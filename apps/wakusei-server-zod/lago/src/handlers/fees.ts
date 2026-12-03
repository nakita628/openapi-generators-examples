import { os } from '@orpc/server'
import * as z from 'zod'
import { CurrencySchema, FeeSchema, FeesPaginatedSchema } from '../components'

export const getFees = os
  .route({
    method: 'GET',
    path: '/fees',
    tags: ['fees'],
    summary: 'List all fees',
    description:
      'This endpoint is used for retrieving all fees that have been issued. Fees are returned from the oldest to the most recent.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
      external_customer_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      external_subscription_id: z
        .string()
        .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
        .exactOptional(),
      event_transaction_id: z
        .string()
        .meta({ examples: ['et_12345678'] })
        .exactOptional(),
      currency: z.intersection(CurrencySchema, z.any().meta({ examples: ['USD'] })).exactOptional(),
      fee_type: z
        .enum(['charge', 'fixed_charge', 'add_on', 'subscription', 'credit', 'commitment'])
        .meta({ examples: ['charge'] })
        .exactOptional(),
      billable_metric_code: z
        .string()
        .meta({ examples: ['bm_code'] })
        .exactOptional(),
      payment_status: z
        .enum(['pending', 'succeeded', 'failed', 'refunded'])
        .meta({ examples: ['succeeded'] })
        .exactOptional(),
      created_at_from: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-03-28T12:21:51Z'] })
        .exactOptional(),
      created_at_to: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-03-28T12:21:51Z'] })
        .exactOptional(),
      succeeded_at_from: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-03-28T12:21:51Z'] })
        .exactOptional(),
      succeeded_at_to: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-03-28T12:21:51Z'] })
        .exactOptional(),
      failed_at_from: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-03-28T12:21:51Z'] })
        .exactOptional(),
      failed_at_to: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-03-28T12:21:51Z'] })
        .exactOptional(),
      refunded_at_from: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-03-28T12:21:51Z'] })
        .exactOptional(),
      refunded_at_to: z.iso
        .datetime({ offset: true })
        .meta({ examples: ['2023-03-28T12:21:51Z'] })
        .exactOptional(),
    }),
  )
  .output(FeesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeesLagoId = os
  .route({
    method: 'GET',
    path: '/fees/{lago_id}',
    tags: ['fees'],
    summary: 'Retrieve a specific fee',
    description: 'This endpoint is used for retrieving a specific fee that has been issued.',
    successDescription: 'Fee',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(FeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFeesLagoId = os
  .route({
    method: 'PUT',
    path: '/fees/{lago_id}',
    tags: ['fees'],
    summary: 'Update a fee',
    description:
      'This endpoint is used for updating the payment status of a specific fee. Only a fee that is not attached to an invoice can be updated; once the fee is on an invoice, its payment status follows the invoice and the endpoint returns a `405` error.',
    successDescription: 'Fee updated',
  })
  .input(
    z.object({
      lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }),
      fee: z.object({
        payment_status: z
          .enum(['pending', 'succeeded', 'failed', 'refunded'])
          .meta({
            description:
              'The payment status of the fee. Possible values are `pending`, `succeeded`, `failed` or `refunded`.',
            examples: ['succeeded'],
          }),
      }),
    }),
  )
  .output(FeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFeesLagoId = os
  .route({
    method: 'DELETE',
    path: '/fees/{lago_id}',
    tags: ['fees'],
    summary: 'Delete a fee',
    description: 'This endpoint is used for deleting a specific fee that has not yet been invoiced',
    successDescription: 'Fee deleted',
  })
  .input(
    z.object({ lago_id: z.uuid().meta({ examples: ['1a901a90-1a90-1a90-1a90-1a901a901a90'] }) }),
  )
  .output(FeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
