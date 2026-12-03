import { os } from '@orpc/server'
import { type } from 'arktype'

export const postV8Artifacts = os
  .route({
    method: 'POST',
    path: '/v8/artifacts',
    tags: ['artifacts'],
    summary: 'Query information about an artifact',
    description: 'Query information about an array of artifacts.',
  })
  .input(type({ 'teamId?': type('string'), hashes: type('string[]').describe('artifact hashes') }))
  .output(
    type({
      '[string]': type(
        type(type({ size: 'number', 'tag?': 'string', taskDurationMs: 'number' })).or(
          type({ message: 'string', name: 'string', 'stack?': 'string' }),
        ),
      ).or('null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV8ArtifactsEvents = os
  .route({
    method: 'POST',
    path: '/v8/artifacts/events',
    tags: ['artifacts'],
    summary: 'Record an artifacts cache usage event',
    description:
      'Records an artifacts cache usage event. The body of this request is an array of cache usage events. The supported event types are `HIT` and `MISS`. The source is either `LOCAL` the cache event was on the users filesystem cache or `REMOTE` if the cache event is for a remote cache. When the event is a `HIT` the request also accepts a number `duration` which is the time taken to generate the artifact in the cache.',
    successDescription: 'Success. Event recorded.',
  })
  .input(type({ 'teamId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV8ArtifactsStatus = os
  .route({
    method: 'GET',
    path: '/v8/artifacts/status',
    tags: ['artifacts'],
    summary: 'Get status of Remote Caching for this principal',
    description:
      'Check the status of Remote Caching for this principal. Returns a JSON-encoded status indicating if Remote Caching is enabled, disabled, or disabled due to usage limits.',
  })
  .input(type({ 'teamId?': type('string') }))
  .output(type({ status: "'disabled' | 'enabled' | 'over_limit' | 'paused'" }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV8ArtifactsHash = os
  .route({
    method: 'GET',
    path: '/v8/artifacts/{hash}',
    tags: ['artifacts'],
    summary: 'Download a cache artifact',
    description:
      'Downloads a cache artifact indentified by its `hash` specified on the request path. The artifact is downloaded as an octet-stream. The client should verify the content-length header and response body.',
    successDescription:
      'The artifact was found and is downloaded as a stream. Content-Length should be verified.',
  })
  .input(type({ hash: type('string').describe('The artifact hash'), 'teamId?': type('string') }))
  .output(
    type('unknown').describe('An octet stream response that will be piped to the response stream.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV8ArtifactsHash = os
  .route({
    method: 'PUT',
    path: '/v8/artifacts/{hash}',
    tags: ['artifacts'],
    summary: 'Upload a cache artifact',
    description:
      'Uploads a cache artifact identified by the `hash` specified on the path. The cache artifact can then be downloaded with the provided `hash`.',
    successStatus: 202,
    successDescription: 'File successfully uploaded',
  })
  .input(type({ hash: type('string').describe('The artifact hash'), 'teamId?': type('string') }))
  .output(type({ urls: type('string[]').describe('Array of URLs where the artifact was updated') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
