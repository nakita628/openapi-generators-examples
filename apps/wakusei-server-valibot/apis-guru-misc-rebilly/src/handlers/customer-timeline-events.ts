import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
    }),
  )
  .output(v.array(CustomerTimelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
