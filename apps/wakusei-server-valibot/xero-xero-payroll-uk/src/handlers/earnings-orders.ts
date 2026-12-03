import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(EarningsOrderObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
