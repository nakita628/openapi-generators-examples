import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  IdReadOnlySchema,
  KeySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../components'

export const getKeys = os
  .route({
    method: 'GET',
    path: '/keys',
    tags: ['keys'],
    summary: 'Get all keys',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing a list of keys',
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
      secret: v.optional(v.string()),
      label: v.optional(v.string()),
      is_read_only: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(
    v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(KeySchema) }))]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKeys = os
  .route({
    method: 'POST',
    path: '/keys',
    tags: ['keys'],
    summary: 'Create key',
    description: 'Can only be used by an **administrative** user.',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(KeySchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKeysId = os
  .route({
    method: 'GET',
    path: '/keys/{id}',
    tags: ['keys'],
    summary: 'Get key',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing the key',
  })
  .input(v.object({ id: v.string() }))
  .output(KeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKeysId = os
  .route({
    method: 'PUT',
    path: '/keys/{id}',
    tags: ['keys'],
    summary: 'Update existing key',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    v.object({
      id: v.string(),
      is_read_only: v.optional(
        v.pipe(v.boolean(), v.description('Whether or not this key can only read and not write.')),
      ),
      label: v.optional(v.pipe(v.string(), v.description('Custom label for this API key.'))),
      secret: v.optional(
        v.pipe(
          v.string(),
          v.description('The secret token for authentication.'),
          v.metadata({ examples: ['59cb1e86-a08d-44c9-9b37-c27f4ccd97f4'], readOnly: true }),
        ),
      ),
      time_created: v.optional(TimeCreatedSchema),
      time_updated: v.optional(TimeUpdatedSchema),
      url: v.optional(UrlSchema),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKeysId = os
  .route({
    method: 'DELETE',
    path: '/keys/{id}',
    tags: ['keys'],
    summary: 'Delete key',
    description: 'Can only be used by an **administrative** user.',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(v.object({ id: v.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
