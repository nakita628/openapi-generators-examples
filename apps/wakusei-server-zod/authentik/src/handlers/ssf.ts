import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DeliveryMethodEnumSchema,
  PaginatedSSFStreamListSchema,
  SSFStreamSchema,
} from '../components'

export const getSsfStreams = os
  .route({ method: 'GET', path: '/ssf/streams/', tags: ['ssf'], description: 'SSFStream Viewset' })
  .input(
    z.object({
      delivery_method: DeliveryMethodEnumSchema.exactOptional(),
      endpoint_url: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      provider: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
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
  .input(z.object({ uuid: z.uuid() }))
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
  .input(z.object({ uuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
