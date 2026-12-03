import { os } from '@orpc/server'
import * as z from 'zod'
import { ExpenseSchema, ExpensesSchema } from '../components'

export const getExpenses = os
  .route({
    method: 'GET',
    path: '/expenses',
    tags: ['Expenses'],
    summary: 'Retrieve a list of expenses',
    description:
      "Get all your expenses, or use the query parameters to filter the results.\n\nThe expenses are sorted by the `expense_date` value in reverse chronological order, and they're **paginated**.\nThe maximum number of expenses returned per page is specified by the `count` parameter.\nTo get the next page of results, make a new request and use the `expense_date` value from the last item of the previous page as the value for the `to` parameter.\n\nThe data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively.\n\n:::note\n- The API returns a maximum of 500 expenses per request.\n- This feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successDescription: 'List of expenses',
  })
  .input(
    z.object({
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      state: z
        .enum([
          'missing_info',
          'awaiting_review',
          'reverted',
          'pending_reimbursement',
          'refund_requested',
          'refunded',
          'approved',
          'rejected',
        ])
        .exactOptional(),
      transaction_type: z
        .enum([
          'atm',
          'card_payment',
          'fee',
          'transfer',
          'external',
          'mileage_reimbursement',
          'rev_payment',
        ])
        .exactOptional(),
    }),
  )
  .output(ExpensesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExpensesExpenseId = os
  .route({
    method: 'GET',
    path: '/expenses/{expense_id}',
    tags: ['Expenses'],
    summary: 'Retrieve an expense',
    description:
      'Get the information about a specific expense by ID.\n\nThe data enriched by the user, for example, VAT and cost centre, is returned under `splits[].tax_rate` and `splits[].labels`, respectively.\n\n:::note\nThis feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
    successDescription: 'Expense',
  })
  .input(z.object({ expense_id: z.uuid() }))
  .output(ExpenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExpensesExpenseIdReceiptsReceiptIdContent = os
  .route({
    method: 'GET',
    path: '/expenses/{expense_id}/receipts/{receipt_id}/content',
    tags: ['Expenses'],
    summary: 'Retrieve a receipt related to an expense',
    description:
      "Get the receipt related to an expense by providing the receipt's ID.\n\n:::note\nThis feature is not available in Sandbox.\n:::\n\nFor more information, see the guides: [Retrieve expenses and receipts](https://developer.revolut.com/docs/guides/manage-accounts/accounts-and-transactions/retrieve-expenses).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Expenses** | Expenses | Read | `expenses:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
    successDescription: 'Receipt content. The exact format depends on the receipt.',
  })
  .input(z.object({ expense_id: z.uuid(), receipt_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
