import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AdjustmentActionQuerySchema,
  AdjustmentCreateSchema,
  AdjustmentCreditNotePdfSchema,
  AdjustmentSchema,
  AdjustmentStatusQuerySchema,
  DispositionSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

export const getAdjustments = os
  .route({
    method: 'GET',
    path: '/adjustments',
    tags: ['Adjustments'],
    summary: 'List adjustments',
    description:
      'Returns a paginated list of adjustments. Use the query parameters to page through results.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      action: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AdjustmentActionQuerySchema),
          ),
        )
        .exactOptional(),
      customer_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(50),
        )
        .default(10)
        .exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AdjustmentStatusQuerySchema),
          ),
        )
        .exactOptional(),
      subscription_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      transaction_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(AdjustmentSchema), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdjustments = os
  .route({
    method: 'POST',
    path: '/adjustments',
    tags: ['Adjustments'],
    summary: 'Create an adjustment',
    description:
      "Creates an adjustment for one or more transaction items.\n\nYou can create adjustments to refund or credit all or part of a transaction and its items:\n\n* Refunds return an amount to a customer's original payment method. You can create refund adjustments for transactions that are `completed`.\n* Credits reduce the amount that a customer has to pay for a transaction. You can create credit adjustments for manually-collected transactions that are `billed` or `past_due`.\n\nYou can create adjustments to refund transactions that are `completed`, or to reduce the amount to due on manually-collected transactions that are `billed` or `past_due`.\nMost refunds for live accounts are created with the status of `pending_approval` until reviewed by Paddle, but [some are automatically approved](https://developer.paddle.com/build/transactions/create-transaction-adjustments#background-refunds). For sandbox accounts, Paddle automatically approves refunds every ten minutes.\n\nAdjustments can apply to some or all items on a transaction. You'll need the Paddle ID of the transaction to create a refund or credit for, along with the Paddle ID of any transaction items (`details.line_items[].id`).\n\nIf successful, your response includes a copy of the new adjustment entity.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(AdjustmentCreateSchema)
  .output(z.object({ data: AdjustmentSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdjustmentsAdjustmentIdCreditNote = os
  .route({
    method: 'GET',
    path: '/adjustments/{adjustment_id}/credit-note',
    tags: ['Adjustments'],
    summary: 'Get a PDF credit note for an adjustment',
    description:
      'Returns a link to a credit note PDF for an adjustment.\n\nCredit note PDFs are created for refunds and credits as a record of an adjustment.\n\nThe link returned is not a permanent link. It expires after an hour.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    z.object({
      adjustment_id: z.string(),
      disposition: DispositionSchema.default('attachment').exactOptional(),
    }),
  )
  .output(z.object({ data: AdjustmentCreditNotePdfSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
