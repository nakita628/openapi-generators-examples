import { os } from '@orpc/server'
import * as z from 'zod'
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
      secret: z.string().exactOptional(),
      label: z.string().exactOptional(),
      is_read_only: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(KeySchema).exactOptional() }),
    ),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      is_read_only: z
        .boolean()
        .meta({ description: 'Whether or not this key can only read and not write.' })
        .exactOptional(),
      label: z.string().meta({ description: 'Custom label for this API key.' }).exactOptional(),
      secret: z
        .string()
        .meta({
          description: 'The secret token for authentication.',
          examples: ['59cb1e86-a08d-44c9-9b37-c27f4ccd97f4'],
          readOnly: true,
        })
        .exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      url: UrlSchema.exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
