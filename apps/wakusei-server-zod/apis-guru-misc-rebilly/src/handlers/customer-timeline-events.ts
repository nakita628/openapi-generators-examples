import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomerTimelineSchema } from '../components'

export const getCustomerTimelineEvents = os
  .route({
    method: 'GET',
    path: '/customer-timeline-events',
    tags: ['Customers Timeline'],
    summary: 'Retrieve a list of customer timeline messages for all customers',
    description: 'Retrieve a list of customer timeline messages for all customers.\n',
    successDescription: 'A list of customer timeline messages was retrieved successfully.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
    }),
  )
  .output(z.array(CustomerTimelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
