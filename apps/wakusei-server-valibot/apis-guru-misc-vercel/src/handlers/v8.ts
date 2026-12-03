import { os } from '@orpc/server'
import * as v from 'valibot'

export const postV8Artifacts = os
  .route({
    method: 'POST',
    path: '/v8/artifacts',
    tags: ['artifacts'],
    summary: 'Query information about an artifact',
    description: 'Query information about an array of artifacts.',
  })
  .input(
    v.object({
      teamId: v.optional(v.string()),
      hashes: v.pipe(v.array(v.string()), v.description('artifact hashes')),
    }),
  )
  .output(
    v.record(
      v.string(),
      v.nullable(
        v.union([
          v.object({ size: v.number(), tag: v.optional(v.string()), taskDurationMs: v.number() }),
          v.object({ message: v.string(), name: v.string(), stack: v.optional(v.string()) }),
        ]),
      ),
    ),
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
  .input(v.object({ teamId: v.optional(v.string()) }))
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
  .input(v.object({ teamId: v.optional(v.string()) }))
  .output(v.object({ status: v.picklist(['disabled', 'enabled', 'over_limit', 'paused']) }))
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
  .input(
    v.object({
      hash: v.pipe(
        v.string(),
        v.description('The artifact hash'),
        v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.any(),
      v.description('An octet stream response that will be piped to the response stream.'),
    ),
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
  .input(
    v.object({
      hash: v.pipe(
        v.string(),
        v.description('The artifact hash'),
        v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      ),
      teamId: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      urls: v.pipe(
        v.array(v.string()),
        v.description('Array of URLs where the artifact was updated'),
        v.metadata({
          examples: [['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
