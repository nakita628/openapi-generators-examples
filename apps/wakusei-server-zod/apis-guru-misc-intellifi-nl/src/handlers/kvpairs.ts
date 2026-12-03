import { os } from '@orpc/server'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  KeyValuePairSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const getKvpairs = os
  .route({
    method: 'GET',
    path: '/kvpairs',
    tags: ['kvpairs'],
    summary: 'Get all key-value pairs',
    successDescription: 'A JSON object containing a list of key-value pairs',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      kv_key: z.string().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(KeyValuePairSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKvpairs = os
  .route({
    method: 'POST',
    path: '/kvpairs',
    tags: ['kvpairs'],
    summary: 'Create key-value pair',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(KeyValuePairSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKvpairsId = os
  .route({
    method: 'GET',
    path: '/kvpairs/{id}',
    tags: ['kvpairs'],
    summary: 'Get key-value pair',
    successDescription: 'A JSON object containing the subscription',
  })
  .input(z.object({ id: z.string() }))
  .output(KeyValuePairSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKvpairsId = os
  .route({
    method: 'PUT',
    path: '/kvpairs/{id}',
    tags: ['kvpairs'],
    summary: 'Update existing Key-value pair',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    z.object({
      id: z.string(),
      kv_value: z
        .any()
        .nullable()
        .meta({ description: 'The value of the key value pair.', examples: ['all the bars'] })
        .exactOptional(),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKvpairsId = os
  .route({
    method: 'DELETE',
    path: '/kvpairs/{id}',
    tags: ['kvpairs'],
    summary: 'Delete key-value pair',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
