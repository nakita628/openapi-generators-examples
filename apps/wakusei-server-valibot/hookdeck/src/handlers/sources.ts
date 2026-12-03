import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.maxCodePoints(255))),
            ),
          ]),
          v.description('Filter by source IDs'),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.union([
            v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
            OperatorsSchema,
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155))),
            ),
          ]),
          v.description('The source name'),
        ),
      ),
      disabled: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Include disabled resources in the response'),
        ),
      ),
      disabled_at: v.optional(
        v.pipe(
          v.union([
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            OperatorsSchema,
          ]),
          v.description('Date the source was disabled'),
        ),
      ),
      order_by: v.optional(
        v.pipe(
          v.union([
            v.literal('created_at'),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.literal('created_at')),
              v.length(2),
            ),
          ]),
          v.description('Sort key(s)'),
        ),
      ),
      dir: v.optional(
        v.pipe(
          v.union([
            v.picklist(['asc', 'desc']),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['asc', 'desc'])),
              v.length(2),
            ),
          ]),
          v.description('Sort direction(s)'),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 255 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(255),
          ),
          v.description('Result set size'),
        ),
      ),
      next: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the next set of results'),
        ),
      ),
      prev: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The ID to provide in the query to get the previous set of results'),
        ),
      ),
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
    v.strictObject({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
        v.description('A unique name for the source'),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          v.description('Description for the source'),
        ),
      ),
      allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
      custom_response: v.optional(SourceCustomResponseSchema),
      verification: v.optional(VerificationConfigSchema),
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
    v.strictObject({
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
        v.description('A unique name for the source'),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          v.description('Description for the source'),
        ),
      ),
      allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
      custom_response: v.optional(SourceCustomResponseSchema),
      verification: v.optional(VerificationConfigSchema),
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
    v.object({
      id: v.pipe(v.string(), v.description('Source ID')),
      include: v.optional(v.literal('verification.configs')),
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
    v.object({
      id: v.pipe(v.string(), v.description('Source ID')),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-z0-9-_]+$/), v.maxCodePoints(155)),
          v.description('A unique name for the source'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          v.description('Description for the source'),
        ),
      ),
      allowed_http_methods: v.optional(SourceAllowedHTTPMethodSchema),
      custom_response: v.optional(SourceCustomResponseSchema),
      verification: v.optional(VerificationConfigSchema),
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
  .input(v.object({ id: v.string() }))
  .output(v.strictObject({ id: v.pipe(v.string(), v.description('ID of the source')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSourcesIdDisable = os
  .route({
    method: 'PUT',
    path: '/sources/{id}/disable',
    tags: ['Sources'],
    summary: 'Disable a source',
    successDescription: 'A single source',
  })
  .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.description('Source ID')) }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
