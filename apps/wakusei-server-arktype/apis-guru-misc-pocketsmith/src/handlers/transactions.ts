import { os } from '@orpc/server'
import { type } from 'arktype'
import { AttachmentSchema, TransactionSchema } from '../components'

export const getTransactionsId = os
  .route({
    method: 'GET',
    path: '/transactions/{id}',
    tags: ['Transactions'],
    summary: 'Get a transaction',
    description: 'Gets a transaction by its ID.',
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
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTransactionsId = os
  .route({
    method: 'PUT',
    path: '/transactions/{id}',
    tags: ['Transactions'],
    summary: 'Update a transaction',
    description: 'Updates a transaction by its ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'amount?': type('number').describe('A new amount for the transaction.'),
      'category_id?': type('number.integer').describe(
        'The unique identifier of a new category for the transaction.',
      ),
      'cheque_number?': type('string').describe('A new cheque number for the transaction.'),
      'date?': type('string').describe('A new date for the transaction.'),
      'is_transfer?': type('boolean').describe('Whether the transaction is a transfer or not.'),
      'labels?': type('string').describe(
        'A new comma-separated set of labels for the transaction.',
      ),
      'memo?': type('string').describe('A new memo for the transaction.'),
      'needs_review?': type('boolean').describe(
        'Whether the transaction needs to be reviewed or not.',
      ),
      'note?': type('string').describe('A new note for the transaction.'),
      'payee?': type('string').describe('A new payee for the transaction.'),
    }),
  )
  .output(TransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransactionsId = os
  .route({
    method: 'DELETE',
    path: '/transactions/{id}',
    tags: ['Transactions'],
    summary: 'Delete transaction',
    description: 'Deletes a transaction and all its data by ID.',
    successStatus: 204,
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionsIdAttachments = os
  .route({
    method: 'GET',
    path: '/transactions/{id}/attachments',
    tags: ['Attachments'],
    summary: 'List attachments in transaction',
    description: 'Lists attachments belonging to a transaction by their ID.',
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
  .output(type(AttachmentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionsIdAttachments = os
  .route({
    method: 'POST',
    path: '/transactions/{id}/attachments',
    tags: ['Attachments'],
    summary: 'Assigns attachment to transaction',
    description: 'Assigns an attachment to the transaction by their ID.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attachment_id?': type('number.integer').describe('The unique identifier of the attachment.'),
    }),
  )
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTransactionsTransactionIdAttachmentsAttachmentId = os
  .route({
    method: 'DELETE',
    path: '/transactions/{transaction_id}/attachments/{attachment_id}',
    tags: ['Attachments'],
    summary: 'Unassigns attachment in transaction',
    description:
      'Unassigns a particular attachment by its ID from the transaction ID. This does not delete the attachment, it only removes its association from the transaction.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      transaction_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      attachment_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
