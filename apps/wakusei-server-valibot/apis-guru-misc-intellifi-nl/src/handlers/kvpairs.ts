import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: v.optional(v.string()),
      before: v.optional(v.string()),
      before_id: v.optional(v.string()),
      from: v.optional(v.string()),
      from_id: v.optional(v.string()),
      id_only: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      populate: v.optional(v.string()),
      results_only: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      ),
      select: v.optional(v.string()),
      sort: v.optional(v.optional(v.string(), '-id')),
      until: v.optional(v.string()),
      until_id: v.optional(v.string()),
      timeout_s: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      id: v.optional(IdReadOnlySchema),
      time_created: v.optional(TimeCreatedSchema),
      time_updated: v.optional(TimeUpdatedSchema),
      kv_key: v.optional(v.string()),
    }),
  )
  .output(
    v.intersect([
      ResponseEnvelopeSchema,
      v.partial(v.object({ results: v.array(KeyValuePairSchema) })),
    ]),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      kv_value: v.optional(
        v.pipe(
          v.nullable(v.any()),
          v.description('The value of the key value pair.'),
          v.metadata({ examples: ['all the bars'] }),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
