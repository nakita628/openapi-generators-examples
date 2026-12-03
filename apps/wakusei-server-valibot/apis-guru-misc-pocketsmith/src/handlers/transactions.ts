import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      amount: v.optional(
        v.pipe(
          v.number(),
          v.description('A new amount for the transaction.'),
          v.metadata({ examples: [225] }),
        ),
      ),
      category_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The unique identifier of a new category for the transaction.'),
          v.metadata({ examples: [42] }),
        ),
      ),
      cheque_number: v.optional(
        v.pipe(
          v.string(),
          v.description('A new cheque number for the transaction.'),
          v.metadata({ examples: ['503113643691'] }),
        ),
      ),
      date: v.optional(
        v.pipe(
          v.string(),
          v.description('A new date for the transaction.'),
          v.metadata({ examples: ['2018-02-27'] }),
        ),
      ),
      is_transfer: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the transaction is a transfer or not.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      labels: v.optional(
        v.pipe(
          v.string(),
          v.description('A new comma-separated set of labels for the transaction.'),
          v.metadata({ examples: ['foo,bar,baz'] }),
        ),
      ),
      memo: v.optional(
        v.pipe(
          v.string(),
          v.description('A new memo for the transaction.'),
          v.metadata({ examples: ['Rent'] }),
        ),
      ),
      needs_review: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the transaction needs to be reviewed or not.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      note: v.optional(v.pipe(v.string(), v.description('A new note for the transaction.'))),
      payee: v.optional(
        v.pipe(
          v.string(),
          v.description('A new payee for the transaction.'),
          v.metadata({ examples: ['Bill'] }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(AttachmentSchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      attachment_id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The unique identifier of the attachment.'),
          v.metadata({ examples: [1438154] }),
        ),
      ),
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
    v.object({
      transaction_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      attachment_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
