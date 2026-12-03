import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      accountingBasis: type("'ACCRUAL' | 'CASH'"),
      date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'comparisonPeriodCount?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'comparisonPeriodSize?': type("'DAY' | 'WEEK' | 'MONTH' | 'QUARTER' | 'YEAR'"),
      'accountIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string.uuid[]').and(type('unknown[] <= 50')),
      ),
      'class?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE'").array(),
      ),
      'type?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'systemAccountCodes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'trackingItemIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
      'unassignedToTrackingCategoryIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
    }),
  )
  .output(AccountBalancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
