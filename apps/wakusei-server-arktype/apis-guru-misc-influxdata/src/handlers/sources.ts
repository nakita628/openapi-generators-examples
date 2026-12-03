import { os } from '@orpc/server'
import { type } from 'arktype'
import { BucketsSchema, HealthCheckSchema, SourceSchema, SourcesSchema } from '../components'

export const getSources = os
  .route({
    method: 'GET',
    path: '/sources',
    tags: ['Sources'],
    summary: 'List all sources',
    successDescription: 'A list of sources',
  })
  .input(type({ 'org?': type('string') }))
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
  .input(type({ sourceID: type('string') }))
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
  .input(type({ sourceID: type('string') }))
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
    type({
      sourceID: type('string'),
      'default?': type('boolean'),
      'defaultRP?': type('string'),
      'id?': type('string'),
      'insecureSkipVerify?': type('boolean'),
      'languages?': type("'flux' | 'influxql'").array(),
      'links?': type({
        'buckets?': 'string',
        'health?': 'string',
        'query?': 'string',
        'self?': 'string',
      }),
      'metaUrl?': type('string.url'),
      'name?': type('string'),
      'orgID?': type('string'),
      'password?': type('string'),
      'sharedSecret?': type('string'),
      'telegraf?': type('string'),
      'token?': type('string'),
      'type?': type("'v1' | 'v2' | 'self'"),
      'url?': type('string.url'),
      'username?': type('string'),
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
  .input(type({ sourceID: type('string'), 'org?': type('string') }))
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
  .input(type({ sourceID: type('string') }))
  .output(HealthCheckSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
