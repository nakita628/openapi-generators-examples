import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeliveryMethodEnumSchema,
  PaginatedSSFStreamListSchema,
  SSFStreamSchema,
} from '../components'

export const getSsfStreams = os
  .route({ method: 'GET', path: '/ssf/streams/', tags: ['ssf'], description: 'SSFStream Viewset' })
  .input(
    v.object({
      delivery_method: v.optional(DeliveryMethodEnumSchema),
      endpoint_url: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      provider: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      uuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
