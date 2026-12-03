import { os } from '@orpc/server'
import * as z from 'zod'
import { ListOrdersOutputSchema } from '../components'

export const getListOrders = os
  .route({
    method: 'GET',
    path: '/list-orders',
    description: 'Lists the Outpost orders for your Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      OutpostIdentifierFilter: z
        .string()
        .regex(/^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/)
        .min(1)
        .max(180)
        .exactOptional(),
      NextToken: z
        .string()
        .regex(/^(\d+)##(\S+)$/)
        .min(1)
        .max(2048)
        .meta({ description: 'The pagination token.' })
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'The maximum page size.' })
        .exactOptional(),
    }),
  )
  .output(ListOrdersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
