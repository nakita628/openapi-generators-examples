import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(CustomerTimelineCustomEventSchema))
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
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(CustomerTimelineCustomEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
