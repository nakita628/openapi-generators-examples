import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountBalancesResponseSchema } from '../components'

export const getAccountBalances = os
  .route({
    method: 'GET',
    path: '/account-balances',
    tags: ['AccountData'],
    summary: 'Get the balance of each general ledger account as at a given date',
    description:
      'Retrieves account balances as at `date`, optionally including balances for one or\nmore prior comparison periods, and optionally filtered by account class, type,\naccount IDs, system account code, or tracking item.\n\n### Filtering\n\n- Filter by `class`, `type`, `accountIds`, and/or `systemAccountCodes`. These can be\n  combined freely — when more than one is supplied, the server returns only accounts\n  that match **all** of the supplied filters (an intersection, not a union).\n- `type` values are matched case-sensitively, so use uppercase (for example `BANK`). Inventory\n  asset accounts are reported as, and can only be filtered by, `INVENTORY`; filtering by\n  their underlying account type does not match them.\n- `trackingItemIds` and `unassignedToTrackingCategoryIds` can be used independently of\n  the filters above to further narrow which accounts are returned.\n\n### Comparison periods\n\n- Supplying `comparisonPeriodCount` together with `comparisonPeriodSize` returns\n  additional balances at prior points in time, in addition to the balance at `date`.\n- The n-th comparison date is `date` shifted back n times `comparisonPeriodSize`. For `MONTH`,\n  `QUARTER`, and `YEAR` sizes, a `date` that falls on the last day of its month keeps landing\n  on the last day of the shifted month (so comparisons across February behave correctly).\n- `comparisonPeriodCount` and `comparisonPeriodSize` must be supplied together.\n\n### Bank accounts\n\nBank account data is only available to users with bank account view permission for the\norganisation.\n\n- If the request would include bank accounts and the user lacks this permission, it is\n  rejected with `403 Forbidden`. A request is treated as including bank accounts when it\n  has no account filters, filters by all five `class` values and nothing else, includes\n  `BANK` in `type`, or lists a bank account in `accountIds`.\n- For other requests (for example `class=ASSET`), bank accounts are silently excluded from\n  the response for users without this permission, instead of the request being rejected.\n\n### Results\n\nOnly accounts with a non-zero balance at a given date are returned; accounts and comparison\ndates with a net-zero balance are omitted, so the response can be empty.\n\n### Pagination\n\nThis endpoint does not paginate — all matching account balances are returned in a single\nresponse.\n',
    successDescription: 'Success - returns account balances as at `date`.',
  })
  .input(
    v.object({
      accountingBasis: v.picklist(['ACCRUAL', 'CASH']),
      date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      comparisonPeriodCount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      comparisonPeriodSize: v.optional(v.picklist(['DAY', 'WEEK', 'MONTH', 'QUARTER', 'YEAR'])),
      accountIds: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' }, maxItems: 50 }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.maxLength(50),
        ),
      ),
      class: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', enum: ['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'] },
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      systemAccountCodes: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      trackingItemIds: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
      unassignedToTrackingCategoryIds: v.optional(
        v.pipe(
          v.unknown(),
          v.metadata({ type: 'array', items: { type: 'string', format: 'uuid' } }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
      ),
    }),
  )
  .output(AccountBalancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
