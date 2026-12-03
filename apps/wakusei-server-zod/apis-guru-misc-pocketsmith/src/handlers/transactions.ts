import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      amount: z
        .number()
        .meta({ description: 'A new amount for the transaction.', examples: [225] })
        .exactOptional(),
      category_id: z
        .int()
        .meta({
          description: 'The unique identifier of a new category for the transaction.',
          examples: [42],
        })
        .exactOptional(),
      cheque_number: z
        .string()
        .meta({
          description: 'A new cheque number for the transaction.',
          examples: ['503113643691'],
        })
        .exactOptional(),
      date: z
        .string()
        .meta({ description: 'A new date for the transaction.', examples: ['2018-02-27'] })
        .exactOptional(),
      is_transfer: z
        .boolean()
        .meta({ description: 'Whether the transaction is a transfer or not.', examples: [false] })
        .exactOptional(),
      labels: z
        .string()
        .meta({
          description: 'A new comma-separated set of labels for the transaction.',
          examples: ['foo,bar,baz'],
        })
        .exactOptional(),
      memo: z
        .string()
        .meta({ description: 'A new memo for the transaction.', examples: ['Rent'] })
        .exactOptional(),
      needs_review: z
        .boolean()
        .meta({
          description: 'Whether the transaction needs to be reviewed or not.',
          examples: [false],
        })
        .exactOptional(),
      note: z.string().meta({ description: 'A new note for the transaction.' }).exactOptional(),
      payee: z
        .string()
        .meta({ description: 'A new payee for the transaction.', examples: ['Bill'] })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(AttachmentSchema))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attachment_id: z
        .int()
        .meta({ description: 'The unique identifier of the attachment.', examples: [1438154] })
        .exactOptional(),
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
    z.object({
      transaction_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attachment_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
