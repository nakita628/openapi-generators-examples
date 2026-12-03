import { os } from '@orpc/server'
import { type } from 'arktype'
import { TransactionAccountSchema, TransactionSchema } from '../components'

export const getTransactionAccountsId = os
  .route({
    method: 'GET',
    path: '/transaction_accounts/{id}',
    tags: ['Transaction Accounts'],
    summary: 'Get transaction account',
    description: 'Gets a transaction account by its ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TransactionAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransactionAccountsId = os
  .route({
    method: 'PUT',
    path: '/transaction_accounts/{id}',
    tags: ['Transaction Accounts'],
    summary: 'Update transaction account',
    description: 'Updates the transaction account by its ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'institution_id?': type('number.integer').describe(
        'The unique identifier of a new institution for the transaction account.',
      ),
      'starting_balance?': type('number').describe(
        'The starting balance amount of the transaction account.',
      ),
      'starting_balance_date?': type('string').describe(
        'The starting balance date of the transaction account.',
      ),
    }),
  )
  .output(TransactionAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionAccountsIdTransactions = os
  .route({
    method: 'GET',
    path: '/transaction_accounts/{id}/transactions',
    tags: ['Transactions'],
    summary: 'List transactions in transaction account',
    description: 'Lists transactions belonging to a transaction account by its ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start_date?': type('string'),
      'end_date?': type('string'),
      'updated_since?': type('string'),
      'uncategorised?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': type("'debit' | 'credit'"),
      'needs_review?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(TransactionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionAccountsIdTransactions = os
  .route({
    method: 'POST',
    path: '/transaction_accounts/{id}/transactions',
    tags: ['Transactions'],
    summary: 'Create a transaction in transaction account',
    description: 'Creates a transaction in a transaction account by its ID.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      amount: type('number').describe(
        'The amount of the transaction. A positive amount is a credit, and a negative amount is a debit.',
      ),
      'category_id?': type('number.integer').describe(
        'The unique identifier of a category for the transaction.',
      ),
      'cheque_number?': type('string').describe('A cheque number for the transaction.'),
      date: type('string').describe('The date when the transaction occurred.'),
      'is_transfer?': type('boolean').describe(
        'Whether the transaction should be indicated as a transfer.',
      ),
      'labels?': type('string').describe('A set of comma-separated labels for the transaction.'),
      'memo?': type('string').describe('A memo for the transaction.'),
      'needs_review?': type('boolean').describe(
        'Whether the transaction needs to be reviewed or not.',
      ),
      'note?': type('string').describe('A note for the transaction.'),
      payee: type('string').describe('The payee/merchant of the transaction.'),
    }),
  )
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
