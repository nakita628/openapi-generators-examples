import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountBalancesResponseSchema,
  AccountMovementsResponseSchema,
  AccountTransactionsResponseSchema,
} from './components'

export const contract = {
  getAccountBalances: oc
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
    .output(AccountBalancesResponseSchema),
  getAccountMovements: oc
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
    .output(AccountMovementsResponseSchema),
  getAccountTransactions: oc
    .route({
      method: 'GET',
      path: '/account-transactions',
      tags: ['AccountData'],
      summary:
        'Get general ledger account transactions between two dates, with pagination and filtering',
      description:
        "Retrieves transactions posted between `startDate` and `endDate` (inclusive),\noptionally filtered by account IDs, class, type, or system account code, with\ncursor-based pagination for large result sets.\n\n**First call:** omit `token`. Supply `accountingBasis`, `startDate`, and\n`endDate` (all required), plus any optional filters.\n\n**Continuation calls:** supply only `token`, taken from the previous response's\n`pagination.nextToken`. Do not send any other query parameters — they are\nignored if present, since the original request is captured by the token.\n\n### Pagination\n\n- Results are returned in pages of 200 lines.\n- Use `pagination.nextToken` from the response as the `token` query parameter to fetch\n  the next page. Send only the `token` query parameter on continuation requests — all\n  other query parameters are\n  ignored on a continuation call, since the original request's parameters are already\n  captured by the token.\n- The `token` value is an opaque string. Treat it as an opaque string only — do not\n  parse, modify, or construct it yourself. Tokens may expire.\n- When `pagination` is `null`, you've reached the last page.\n- The API captures a consistent snapshot at the time of the first request (via\n  `maxJournalNumber`), so transactions added while you are paginating through a\n  result set won't appear partway through, and won't cause duplicates or gaps.\n\n### Filtering\n\n- Filter by `accountIds`, `class`, `type`, and/or `systemAccountCodes`. These can be\n  combined freely — when more than one is supplied, the server returns only\n  transactions for accounts that match **all** of the supplied filters (an\n  intersection, not a union).\n- `type` values are matched case-sensitively, so use uppercase (for example `BANK`). Inventory\n  asset accounts are reported as, and can only be filtered by, `INVENTORY`; filtering by\n  their underlying account type does not match them.\n- Use `systemAccountCodes=NONE` to match accounts that have no system account code.\n- Filters are only read from the first request in a pagination sequence — see\n  Pagination above.\n\n### Bank accounts\n\nBank account transactions are only available to users with bank account view permission for\nthe organisation.\n\n- If the user lacks this permission and the request includes `BANK` in `type`, or lists a\n  bank account in `accountIds`, it is rejected with `403 Forbidden`.\n- For all other requests, including unfiltered requests, bank account transactions are\n  silently excluded from the results for users without this permission.\n",
      successDescription:
        "Success - returns account transactions with pagination.\n\n- `lines`: transaction lines for this page (max 200)\n- `pagination.nextToken`: token for the next page (`pagination` is `null` on the last page)\n- `currencyCode`: organisation's base currency\n- `maxJournalNumber`: the snapshot boundary used for pagination consistency\n",
    })
    .input(
      type({
        'accountingBasis?': type("'ACCRUAL' | 'CASH'"),
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'accountIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string.uuid[]').and(type('1 <= unknown[] <= 20')),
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
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'trackingCategories'[]"),
        'maxJournalNumber?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'token?': type('string'),
      }),
    )
    .output(AccountTransactionsResponseSchema),
}
