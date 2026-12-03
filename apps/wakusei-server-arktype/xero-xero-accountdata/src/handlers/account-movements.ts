import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountMovementsResponseSchema } from '../components'

export const getAccountMovements = os
  .route({
    method: 'GET',
    path: '/account-movements',
    tags: ['AccountData'],
    summary: 'Get the net movement of each general ledger account over a date range',
    description:
      'Retrieves account movements between `startDate` and `endDate`, optionally\nincluding movements for one or more prior comparison periods of the same length,\nand optionally filtered by account class, type, account IDs, system account code,\nor tracking item.\n\n### Filtering\n\n- Filter by `class`, `type`, `accountIds`, and/or `systemAccountCodes`. These can be\n  combined freely — when more than one is supplied, the server returns only accounts\n  that match **all** of the supplied filters (an intersection, not a union).\n- `type` values are matched case-sensitively, so use uppercase (for example `BANK`). Inventory\n  asset accounts are reported as, and can only be filtered by, `INVENTORY`; filtering by\n  their underlying account type does not match them.\n- `trackingItemIds` and `unassignedToTrackingCategoryIds` can be used independently of\n  the filters above to further narrow which accounts are returned.\n\n### Comparison periods\n\n- Supplying `comparisonPeriodCount` together with `comparisonPeriodSize` returns\n  additional movements for prior date ranges of the same length, in addition to the\n  movement between `startDate` and `endDate`.\n- Each comparison range is calculated by moving the primary range back by\n  `comparisonPeriodSize`, `comparisonPeriodCount` times. For `MONTH`, `QUARTER`, and\n  `YEAR` sizes, range boundaries that fall on the last day of a month keep landing on\n  the last day of the shifted month.\n- `comparisonPeriodCount` and `comparisonPeriodSize` must be supplied together.\n- The primary range and every comparison range must not overlap each other. A request\n  whose periods would overlap is rejected with `400 Bad Request`. Ranges that share a single boundary day count as\n  overlapping, which month-end adjustment can cause when shifting by `MONTH`, `QUARTER`, or\n  `YEAR`.\n\n### Bank accounts\n\nBank account data is only available to users with bank account view permission for the\norganisation.\n\n- If the request would include bank accounts and the user lacks this permission, it is\n  rejected with `403 Forbidden`. A request is treated as including bank accounts when it\n  has no account filters, filters by all five `class` values and nothing else, includes\n  `BANK` in `type`, or lists a bank account in `accountIds`.\n- For other requests (for example `class=ASSET`), bank accounts are silently excluded from\n  the response for users without this permission, instead of the request being rejected.\n\n### Pagination\n\nThis endpoint does not paginate — the full set of matching account movements is\nreturned in a single response.\n\n### Results\n\nOnly combinations of account and date range with non-zero movement are returned; comparison\nranges are not zero-filled. The response is a flat list with no guaranteed ordering.\n',
    successDescription: 'Success - returns account movements for the requested range(s).',
  })
  .input(
    type({
      accountingBasis: type("'ACCRUAL' | 'CASH'"),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      endDate: type(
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
  .output(AccountMovementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
