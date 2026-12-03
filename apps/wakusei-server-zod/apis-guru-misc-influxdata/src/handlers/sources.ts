import { os } from '@orpc/server'
import * as z from 'zod'
import { BucketsSchema, HealthCheckSchema, SourceSchema, SourcesSchema } from '../components'

export const getSources = os
  .route({
    method: 'GET',
    path: '/sources',
    tags: ['Sources'],
    summary: 'List all sources',
    successDescription: 'A list of sources',
  })
  .input(z.object({ org: z.string().exactOptional() }))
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
  .input(z.object({ sourceID: z.string() }))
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
  .input(z.object({ sourceID: z.string() }))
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
    z.object({
      sourceID: z.string(),
      default: z.boolean().exactOptional(),
      defaultRP: z.string().exactOptional(),
      id: z.string().exactOptional(),
      insecureSkipVerify: z.boolean().exactOptional(),
      languages: z
        .array(z.enum(['flux', 'influxql']))
        .meta({ readOnly: true })
        .exactOptional(),
      links: z
        .object({
          buckets: z.string().exactOptional(),
          health: z.string().exactOptional(),
          query: z.string().exactOptional(),
          self: z.string().exactOptional(),
        })
        .exactOptional(),
      metaUrl: z.url().exactOptional(),
      name: z.string().exactOptional(),
      orgID: z.string().exactOptional(),
      password: z.string().exactOptional(),
      sharedSecret: z.string().exactOptional(),
      telegraf: z.string().exactOptional(),
      token: z.string().exactOptional(),
      type: z.enum(['v1', 'v2', 'self']).exactOptional(),
      url: z.url().exactOptional(),
      username: z.string().exactOptional(),
    }),
  )
  .output(SourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSourceIDBuckets = os
  .route({
    method: 'GET',
    path: '/sources/{sourceID}/buckets',
    tags: ['Sources', 'Buckets'],
    summary: 'Get buckets in a source',
    successDescription: 'A source',
  })
  .input(z.object({ sourceID: z.string(), org: z.string().exactOptional() }))
  .output(BucketsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSourcesSourceIDHealth = os
  .route({
    method: 'GET',
    path: '/sources/{sourceID}/health',
    tags: ['Sources'],
    summary: 'Get the health of a source',
    successDescription: 'The source is healthy',
  })
  .input(z.object({ sourceID: z.string() }))
  .output(HealthCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
