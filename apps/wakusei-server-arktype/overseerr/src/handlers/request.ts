import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'take?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'skip?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'filter?': type(
        "'all' | 'approved' | 'available' | 'pending' | 'processing' | 'unavailable' | 'failed' | 'deleted' | 'completed' | null",
      ),
      'sort?': type("'added' | 'modified'"),
      'requestedBy?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
    }),
  )
  .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaRequestSchema).array() }))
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
    type({
      mediaType: "'movie' | 'tv'",
      mediaId: 'number',
      'tvdbId?': 'number',
      'seasons?': "number >= 0[] | 'all'",
      'is4k?': 'boolean',
      'serverId?': 'number',
      'profileId?': 'number',
      'rootFolder?': 'string',
      'languageProfileId?': 'number',
      'userId?': 'number | null',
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
    type({
      'total?': 'number',
      'movie?': 'number',
      'tv?': 'number',
      'pending?': 'number',
      'approved?': 'number',
      'declined?': 'number',
      'processing?': 'number',
      'available?': 'number',
    }),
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
  .input(type({ requestId: type('string') }))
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
    type({
      requestId: type('string'),
      mediaType: type("'movie' | 'tv'"),
      'seasons?': type('number >= 0[]'),
      'is4k?': type('boolean'),
      'serverId?': type('number'),
      'profileId?': type('number'),
      'rootFolder?': type('string'),
      'languageProfileId?': type('number'),
      'userId?': type('number | null'),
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
  .input(type({ requestId: type('string') }))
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
  .input(type({ requestId: type('string') }))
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
  .input(type({ requestId: type('string'), status: type("'approve' | 'decline'") }))
  .output(MediaRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
