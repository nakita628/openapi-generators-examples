import { os } from '@orpc/server'
import * as z from 'zod'
import { PayItemSchema, PayItemsSchema } from '../components'

export const getPayItems = os
  .route({
    method: 'GET',
    path: '/PayItems',
    tags: ['PayrollAu'],
    summary: 'Retrieves pay items',
    successDescription: 'search results matching criteria',
  })
  .input(
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PayItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPayItems = os
  .route({
    method: 'POST',
    path: '/PayItems',
    tags: ['PayrollAu'],
    summary: 'Creates a pay item',
    successDescription: 'A successful request - currently returns empty array for JSON',
  })
  .input(PayItemSchema)
  .output(PayItemsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
