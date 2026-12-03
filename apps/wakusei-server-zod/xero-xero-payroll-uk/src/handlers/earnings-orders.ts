import { os } from '@orpc/server'
import * as z from 'zod'
import { EarningsOrderObjectSchema, EarningsOrdersSchema } from '../components'

export const getEarningsOrders = os
  .route({
    method: 'GET',
    path: '/EarningsOrders',
    tags: ['PayrollUk'],
    summary: 'Retrieves earnings orders',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(EarningsOrdersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEarningsOrdersId = os
  .route({
    method: 'GET',
    path: '/EarningsOrders/{id}',
    tags: ['PayrollUk'],
    summary: 'Retrieves a specific earnings orders by using a unique earnings orders id',
    successDescription: 'search results matching criteria',
  })
  .input(z.object({ id: z.uuid() }))
  .output(EarningsOrderObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
