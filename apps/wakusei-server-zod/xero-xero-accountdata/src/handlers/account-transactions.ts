import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountTransactionsResponseSchema } from '../components'

export const getAccountTransactions = os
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
    z.object({
      accountingBasis: z.enum(['ACCRUAL', 'CASH']).exactOptional(),
      startDate: z.iso.date().exactOptional(),
      endDate: z.iso.date().exactOptional(),
      accountIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.uuid()).min(1).max(20),
        )
        .exactOptional(),
      class: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['ASSET', 'LIABILITY', 'EQUITY', 'REVENUE', 'EXPENSE'])),
        )
        .exactOptional(),
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      systemAccountCodes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('trackingCategories')),
        )
        .exactOptional(),
      maxJournalNumber: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      token: z.string().exactOptional(),
    }),
  )
  .output(AccountTransactionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
