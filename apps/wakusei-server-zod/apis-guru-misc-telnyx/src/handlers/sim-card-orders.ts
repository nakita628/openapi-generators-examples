import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationMetaSchema, SIMCardOrderSchema, SimCardOrderCreateSchema } from '../components'

export const getSimCardOrders = os
  .route({
    method: 'GET',
    path: '/sim_card_orders',
    tags: ['SIM Card Orders'],
    summary: 'Get all SIM card orders',
    description: 'Get all SIM card orders according to filters.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      'filter[created_at]': z
        .string()
        .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
        .exactOptional(),
      'filter[updated_at]': z
        .string()
        .meta({ examples: ['2018-02-02T22:25:27.521Z'] })
        .exactOptional(),
      'filter[quantity]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [21] })
        .exactOptional(),
      'filter[cost.amount]': z
        .string()
        .meta({ examples: ['2.53'] })
        .exactOptional(),
      'filter[cost.currency]': z
        .string()
        .meta({ examples: ['USD'] })
        .exactOptional(),
      'filter[address.id]': z
        .string()
        .meta({ examples: ['1293384261075731499'] })
        .exactOptional(),
      'filter[address.street_address]': z
        .string()
        .meta({ examples: ['311 W Superior St'] })
        .exactOptional(),
      'filter[address.extended_address]': z
        .string()
        .meta({ examples: ['Suite 504'] })
        .exactOptional(),
      'filter[address.locality]': z
        .string()
        .meta({ examples: ['Chicago'] })
        .exactOptional(),
      'filter[address.administrative_area]': z
        .string()
        .meta({ examples: ['IL'] })
        .exactOptional(),
      'filter[address.country_code]': z
        .string()
        .meta({ examples: ['US'] })
        .exactOptional(),
      'filter[address.postal_code]': z
        .string()
        .meta({ examples: ['60654'] })
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(SIMCardOrderSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSimCardOrders = os
  .route({
    method: 'POST',
    path: '/sim_card_orders',
    tags: ['SIM Card Orders'],
    summary: 'Create a SIM card order',
    description: 'Creates a new order for SIM cards.',
    successDescription: 'Successful Response',
  })
  .input(SimCardOrderCreateSchema)
  .output(z.object({ data: SIMCardOrderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSimCardOrdersId = os
  .route({
    method: 'GET',
    path: '/sim_card_orders/{id}',
    tags: ['SIM Card Orders'],
    summary: 'Get a single SIM card order',
    description: 'Get a single SIM card order by its ID.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }) }))
  .output(z.object({ data: SIMCardOrderSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
