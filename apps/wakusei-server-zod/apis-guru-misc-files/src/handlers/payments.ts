import { os } from '@orpc/server'
import * as z from 'zod'
import { AccountLineItemEntitySchema } from '../components'

export const getPayments = os
  .route({
    method: 'GET',
    path: '/payments',
    tags: ['payments'],
    summary: 'List Payments',
    description: 'List Payments',
    successDescription: 'A list of Payments objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AccountLineItemEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsId = os
  .route({
    method: 'GET',
    path: '/payments/{id}',
    tags: ['payments'],
    summary: 'Show Payment',
    description: 'Show Payment',
    successDescription: 'The Payments object.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AccountLineItemEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
