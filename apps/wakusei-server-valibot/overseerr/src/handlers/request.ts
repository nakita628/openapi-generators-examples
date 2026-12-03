import { os } from '@orpc/server'
import * as v from 'valibot'
import { MediaRequestSchema, PageInfoSchema } from '../components'

export const getRequest = os
  .route({
    method: 'GET',
    path: '/request',
    tags: ['request'],
    summary: 'Get all requests',
    description:
      "Returns all requests if the user has the `ADMIN` or `MANAGE_REQUESTS` permissions. Otherwise, only the logged-in user's requests are returned.\n\nIf the `requestedBy` parameter is specified, only requests from that particular user ID will be returned.\n",
    successDescription: 'Requests returned',
  })
  .input(
    v.object({
      take: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      filter: v.optional(
        v.nullable(
          v.picklist([
            'all',
            'approved',
            'available',
            'pending',
            'processing',
            'unavailable',
            'failed',
            'deleted',
            'completed',
          ]),
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['added', 'modified']), 'added')),
      requestedBy: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ pageInfo: PageInfoSchema, results: v.array(MediaRequestSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequest = os
  .route({
    method: 'POST',
    path: '/request',
    tags: ['request'],
    summary: 'Create new request',
    description:
      'Creates a new request with the provided media ID and type. The `REQUEST` permission is required.\n\nIf the user has the `ADMIN` or `AUTO_APPROVE` permissions, their request will be auomatically approved.\n',
    successStatus: 201,
    successDescription: 'Succesfully created the request',
  })
  .input(
    v.object({
      mediaType: v.pipe(v.picklist(['movie', 'tv']), v.metadata({ examples: ['movie'] })),
      mediaId: v.pipe(v.number(), v.metadata({ examples: [123] })),
      tvdbId: v.optional(v.pipe(v.number(), v.metadata({ examples: [123] }))),
      seasons: v.optional(v.union([v.array(v.pipe(v.number(), v.minValue(0))), v.literal('all')])),
      is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      serverId: v.optional(v.number()),
      profileId: v.optional(v.number()),
      rootFolder: v.optional(v.string()),
      languageProfileId: v.optional(v.number()),
      userId: v.optional(v.nullable(v.number())),
    }),
  )
  .output(MediaRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestCount = os
  .route({
    method: 'GET',
    path: '/request/count',
    tags: ['request'],
    summary: 'Gets request counts',
    description: 'Returns the number of pending and approved requests.\n',
    successDescription: 'Request counts returned',
  })
  .output(
    v.partial(
      v.object({
        total: v.number(),
        movie: v.number(),
        tv: v.number(),
        pending: v.number(),
        approved: v.number(),
        declined: v.number(),
        processing: v.number(),
        available: v.number(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestRequestId = os
  .route({
    method: 'GET',
    path: '/request/{requestId}',
    tags: ['request'],
    summary: 'Get MediaRequest',
    description: 'Returns a specific MediaRequest in a JSON object.',
    successDescription: 'Succesfully returns request',
  })
  .input(v.object({ requestId: v.string() }))
  .output(MediaRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRequestRequestId = os
  .route({
    method: 'PUT',
    path: '/request/{requestId}',
    tags: ['request'],
    summary: 'Update MediaRequest',
    description:
      'Updates a specific media request and returns the request in a JSON object. Requires the `MANAGE_REQUESTS` permission.',
    successDescription: 'Succesfully updated request',
  })
  .input(
    v.object({
      requestId: v.string(),
      mediaType: v.picklist(['movie', 'tv']),
      seasons: v.optional(v.array(v.pipe(v.number(), v.minValue(0)))),
      is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      serverId: v.optional(v.number()),
      profileId: v.optional(v.number()),
      rootFolder: v.optional(v.string()),
      languageProfileId: v.optional(v.number()),
      userId: v.optional(v.nullable(v.number())),
    }),
  )
  .output(MediaRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRequestRequestId = os
  .route({
    method: 'DELETE',
    path: '/request/{requestId}',
    tags: ['request'],
    summary: 'Delete request',
    description:
      'Removes a request. If the user has the `MANAGE_REQUESTS` permission, any request can be removed. Otherwise, only pending requests can be removed.',
    successStatus: 204,
    successDescription: 'Succesfully removed request',
  })
  .input(v.object({ requestId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequestRequestIdRetry = os
  .route({
    method: 'POST',
    path: '/request/{requestId}/retry',
    tags: ['request'],
    summary: 'Retry failed request',
    description:
      'Retries a request by resending requests to Sonarr or Radarr.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n',
    successDescription: 'Retry triggered',
  })
  .input(v.object({ requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
  .output(MediaRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequestRequestIdStatus = os
  .route({
    method: 'POST',
    path: '/request/{requestId}/{status}',
    tags: ['request'],
    summary: "Update a request's status",
    description:
      "Updates a request's status to approved or declined. Also returns the request in a JSON object.\n\nRequires the `MANAGE_REQUESTS` permission or `ADMIN`.\n",
    successDescription: 'Request status changed',
  })
  .input(
    v.object({
      requestId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      status: v.picklist(['approve', 'decline']),
    }),
  )
  .output(MediaRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
