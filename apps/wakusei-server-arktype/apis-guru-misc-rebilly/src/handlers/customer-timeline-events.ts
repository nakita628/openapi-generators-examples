import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(CustomerTimelineSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
