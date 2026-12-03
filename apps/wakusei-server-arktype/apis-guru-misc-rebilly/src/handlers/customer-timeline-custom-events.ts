import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
    }),
  )
  .output(type(CustomerTimelineCustomEventSchema).array())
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(CustomerTimelineCustomEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
