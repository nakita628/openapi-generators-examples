import { os } from '@orpc/server'
import * as z from 'zod'
import {
  OperatorsSchema,
  SourceAllowedHTTPMethodSchema,
  SourceCustomResponseSchema,
  SourcePaginatedResultSchema,
  SourceSchema,
  VerificationConfigSchema,
} from '../components'

export const getSources = os
  .route({
    method: 'GET',
    path: '/sources',
    tags: ['Sources'],
    summary: 'Get sources',
    successDescription: 'List of sources',
  })
  .input(
    z.object({
      id: z
        .union([
          z.string().max(255),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255)),
          ),
        ])
        .meta({ description: 'Filter by source IDs' })
        .exactOptional(),
      name: z
        .union([
          z
            .string()
            .regex(/^[A-z0-9-_]+$/)
            .max(155),
          OperatorsSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(/^[A-z0-9-_]+$/)
                .max(155),
            ),
          ),
        ])
        .meta({ description: 'The source name' })
        .exactOptional(),
      disabled: z
        .stringbool()
        .meta({ description: 'Include disabled resources in the response' })
        .exactOptional(),
      disabled_at: z
        .union([z.iso.datetime({ offset: true }).nullable(), OperatorsSchema])
        .meta({ description: 'Date the source was disabled' })
        .exactOptional(),
      order_by: z
        .union([
          z.literal('created_at'),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('created_at')).length(2),
          ),
        ])
        .meta({ description: 'Sort key(s)' })
        .exactOptional(),
      dir: z
        .union([
          z.enum(['asc', 'desc']),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['asc', 'desc'])).length(2),
          ),
        ])
        .meta({ description: 'Sort direction(s)' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(255),
        )
        .meta({ description: 'Result set size' })
        .exactOptional(),
      next: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the next set of results' })
        .exactOptional(),
      prev: z
        .string()
        .max(255)
        .meta({ description: 'The ID to provide in the query to get the previous set of results' })
        .exactOptional(),
    }),
  )
  .output(SourcePaginatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSources = os
  .route({
    method: 'POST',
    path: '/sources',
    tags: ['Sources'],
    summary: 'Create a source',
    successDescription: 'A single source',
  })
  .input(
    z.strictObject({
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .meta({ description: 'A unique name for the source' }),
      description: z
        .string()
        .max(500)
        .nullable()
        .meta({ description: 'Description for the source' })
        .exactOptional(),
      allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
      custom_response: SourceCustomResponseSchema.exactOptional(),
      verification: VerificationConfigSchema.exactOptional(),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSources = os
  .route({
    method: 'PUT',
    path: '/sources',
    tags: ['Sources'],
    summary: 'Update or create a source',
    successDescription: 'A single source',
  })
  .input(
    z.strictObject({
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .meta({ description: 'A unique name for the source' }),
      description: z
        .string()
        .max(500)
        .nullable()
        .meta({ description: 'Description for the source' })
        .exactOptional(),
      allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
      custom_response: SourceCustomResponseSchema.exactOptional(),
      verification: VerificationConfigSchema.exactOptional(),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesId = os
  .route({
    method: 'GET',
    path: '/sources/{id}',
    tags: ['Sources'],
    summary: 'Get a source',
    successDescription: 'A single source',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Source ID' }),
      include: z.literal('verification.configs').exactOptional(),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesId = os
  .route({
    method: 'PUT',
    path: '/sources/{id}',
    tags: ['Sources'],
    summary: 'Update a source',
    successDescription: 'A single source',
  })
  .input(
    z.object({
      id: z.string().meta({ description: 'Source ID' }),
      name: z
        .string()
        .regex(/^[A-z0-9-_]+$/)
        .max(155)
        .meta({ description: 'A unique name for the source' })
        .exactOptional(),
      description: z
        .string()
        .max(500)
        .nullable()
        .meta({ description: 'Description for the source' })
        .exactOptional(),
      allowed_http_methods: SourceAllowedHTTPMethodSchema.exactOptional(),
      custom_response: SourceCustomResponseSchema.exactOptional(),
      verification: VerificationConfigSchema.exactOptional(),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesId = os
  .route({
    method: 'DELETE',
    path: '/sources/{id}',
    tags: ['Sources'],
    summary: 'Delete a source',
    successDescription: 'A single source',
  })
  .input(z.object({ id: z.string() }))
  .output(z.strictObject({ id: z.string().meta({ description: 'ID of the source' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesIdDisable = os
  .route({
    method: 'PUT',
    path: '/sources/{id}/disable',
    tags: ['Sources'],
    summary: 'Disable a source',
    successDescription: 'A single source',
  })
  .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesIdArchive = os
  .route({
    method: 'PUT',
    path: '/sources/{id}/archive',
    tags: ['Sources'],
    summary: 'Disable a source',
    successDescription: 'A single source',
  })
  .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesIdEnable = os
  .route({
    method: 'PUT',
    path: '/sources/{id}/enable',
    tags: ['Sources'],
    summary: 'Enable a source',
    successDescription: 'A single source',
  })
  .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesIdUnarchive = os
  .route({
    method: 'PUT',
    path: '/sources/{id}/unarchive',
    tags: ['Sources'],
    summary: 'Enable a source',
    successDescription: 'A single source',
  })
  .input(z.object({ id: z.string().meta({ description: 'Source ID' }) }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
