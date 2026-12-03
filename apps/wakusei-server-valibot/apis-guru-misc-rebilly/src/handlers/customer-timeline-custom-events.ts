import { os } from '@orpc/server'
import * as v from 'valibot'
import { CustomerTimelineCustomEventSchema } from '../components'

export const getCustomerTimelineCustomEvents = os
  .route({
    method: 'GET',
    path: '/customer-timeline-custom-events',
    tags: ['Customers Timeline'],
    summary: 'Retrieve a list of customer timeline custom event types',
    description: 'Retrieve a list of customer timeline custom event types.\n',
    successDescription:
      'A list of customer timeline custom event types was retrieved successfully.',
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
  .output(v.array(CustomerTimelineCustomEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomerTimelineCustomEvents = os
  .route({
    method: 'POST',
    path: '/customer-timeline-custom-events',
    tags: ['Customers'],
    summary: 'Create Customer Timeline custom event type',
    description: 'Create Customer Timeline custom event type.\n',
    successStatus: 201,
    successDescription: 'Customer Timeline Custom Event Type was created.',
  })
  .input(CustomerTimelineCustomEventSchema)
  .output(CustomerTimelineCustomEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomerTimelineCustomEventsId = os
  .route({
    method: 'GET',
    path: '/customer-timeline-custom-events/{id}',
    tags: ['Customers Timeline'],
    summary: 'Retrieve customer timeline custom event type with specified identifier string',
    description: 'Retrieve customer timeline custom event type.\n',
    successDescription: 'Customer Timeline custom event type was retrieved successfully.',
  })
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(CustomerTimelineCustomEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
