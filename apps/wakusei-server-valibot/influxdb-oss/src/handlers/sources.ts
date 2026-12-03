import { os } from '@orpc/server'
import * as v from 'valibot'
import { BucketsSchema, HealthCheckSchema, SourceSchema, SourcesSchema } from '../components'

export const getSources = os
  .route({
    method: 'GET',
    path: '/sources',
    tags: ['Sources'],
    summary: 'List all sources',
    successDescription: 'A list of sources',
  })
  .input(v.object({ org: v.optional(v.string()) }))
  .output(SourcesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSources = os
  .route({
    method: 'POST',
    path: '/sources',
    tags: ['Sources'],
    summary: 'Create a source',
    successStatus: 201,
    successDescription: 'Created Source',
  })
  .input(SourceSchema)
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSourceID = os
  .route({
    method: 'GET',
    path: '/sources/{sourceID}',
    tags: ['Sources'],
    summary: 'Retrieve a source',
    successDescription: 'A source',
  })
  .input(v.object({ sourceID: v.string() }))
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSourcesSourceID = os
  .route({
    method: 'DELETE',
    path: '/sources/{sourceID}',
    tags: ['Sources'],
    summary: 'Delete a source',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(v.object({ sourceID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSourcesSourceID = os
  .route({
    method: 'PATCH',
    path: '/sources/{sourceID}',
    tags: ['Sources'],
    summary: 'Update a Source',
    successDescription: 'Created Source',
  })
  .input(
    v.object({
      sourceID: v.string(),
      links: v.optional(
        v.partial(
          v.object({
            self: v.string(),
            query: v.string(),
            health: v.string(),
            buckets: v.string(),
          }),
        ),
      ),
      id: v.optional(v.string()),
      orgID: v.optional(v.string()),
      default: v.optional(v.boolean()),
      name: v.optional(v.string()),
      type: v.optional(v.picklist(['v1', 'v2', 'self'])),
      url: v.optional(v.pipe(v.string(), v.url())),
      insecureSkipVerify: v.optional(v.boolean()),
      telegraf: v.optional(v.string()),
      token: v.optional(v.string()),
      username: v.optional(v.string()),
      password: v.optional(v.string()),
      sharedSecret: v.optional(v.string()),
      metaUrl: v.optional(v.pipe(v.string(), v.url())),
      defaultRP: v.optional(v.string()),
      languages: v.optional(
        v.pipe(v.array(v.picklist(['flux', 'influxql'])), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSourceIDHealth = os
  .route({
    method: 'GET',
    path: '/sources/{sourceID}/health',
    tags: ['Sources'],
    summary: 'Get the health of a source',
    successDescription: 'The source is healthy',
  })
  .input(v.object({ sourceID: v.string() }))
  .output(HealthCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSourceIDBuckets = os
  .route({
    method: 'GET',
    path: '/sources/{sourceID}/buckets',
    tags: ['Sources', 'Buckets'],
    summary: 'Get buckets in a source',
    successDescription: 'A source',
  })
  .input(v.object({ sourceID: v.string(), org: v.optional(v.string()) }))
  .output(BucketsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
