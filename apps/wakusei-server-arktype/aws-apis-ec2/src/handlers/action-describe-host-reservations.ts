import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, HostReservationIdSchema } from '../components'

export const getActionDescribeHostReservations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeHostReservations',
    description: 'Describes reservations that are associated with Dedicated Hosts in your account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'HostReservationIdSet?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(HostReservationIdSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': type('string'),
      Action: type("'DescribeHostReservations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeHostReservations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeHostReservations',
    description: 'Describes reservations that are associated with Dedicated Hosts in your account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeHostReservations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
