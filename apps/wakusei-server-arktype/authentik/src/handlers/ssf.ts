import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeliveryMethodEnumSchema,
  PaginatedSSFStreamListSchema,
  SSFStreamSchema,
} from '../components'

export const getSsfStreams = os
  .route({ method: 'GET', path: '/ssf/streams/', tags: ['ssf'], description: 'SSFStream Viewset' })
  .input(
    type({
      'delivery_method?': DeliveryMethodEnumSchema,
      'endpoint_url?': type('string'),
      'ordering?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  )
  .output(PaginatedSSFStreamListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSsfStreamsUuid = os
  .route({
    method: 'GET',
    path: '/ssf/streams/{uuid}/',
    tags: ['ssf'],
    description: 'SSFStream Viewset',
  })
  .input(type({ uuid: type('string.uuid') }))
  .output(SSFStreamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSsfStreamsUuid = os
  .route({
    method: 'DELETE',
    path: '/ssf/streams/{uuid}/',
    tags: ['ssf'],
    description: 'SSFStream Viewset',
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ uuid: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
