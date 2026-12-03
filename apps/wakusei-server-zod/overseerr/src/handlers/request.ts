import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      take: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ examples: [20] }),
        )
        .exactOptional(),
      skip: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ examples: [0] }),
        )
        .exactOptional(),
      filter: z
        .enum([
          'all',
          'approved',
          'available',
          'pending',
          'processing',
          'unavailable',
          'failed',
          'deleted',
          'completed',
        ])
        .nullable()
        .exactOptional(),
      sort: z.enum(['added', 'modified']).default('added').exactOptional(),
      requestedBy: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                  ? Number(val)
                  : val,
              z.number(),
            )
            .nullable()
            .meta({ examples: [1] }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      pageInfo: PageInfoSchema.exactOptional(),
      results: z.array(MediaRequestSchema).exactOptional(),
    }),
  )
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
    z.object({
      mediaType: z.enum(['movie', 'tv']).meta({ examples: ['movie'] }),
      mediaId: z.number().meta({ examples: [123] }),
      tvdbId: z
        .number()
        .meta({ examples: [123] })
        .exactOptional(),
      seasons: z.xor([z.array(z.number().min(0)), z.literal('all')]).exactOptional(),
      is4k: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      serverId: z.number().exactOptional(),
      profileId: z.number().exactOptional(),
      rootFolder: z.string().exactOptional(),
      languageProfileId: z.number().exactOptional(),
      userId: z.number().nullable().exactOptional(),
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
    z.object({
      total: z.number().exactOptional(),
      movie: z.number().exactOptional(),
      tv: z.number().exactOptional(),
      pending: z.number().exactOptional(),
      approved: z.number().exactOptional(),
      declined: z.number().exactOptional(),
      processing: z.number().exactOptional(),
      available: z.number().exactOptional(),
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
  .input(z.object({ requestId: z.string() }))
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
    z.object({
      requestId: z.string(),
      mediaType: z.enum(['movie', 'tv']),
      seasons: z.array(z.number().min(0)).exactOptional(),
      is4k: z
        .boolean()
        .meta({ examples: [false] })
        .exactOptional(),
      serverId: z.number().exactOptional(),
      profileId: z.number().exactOptional(),
      rootFolder: z.string().exactOptional(),
      languageProfileId: z.number().exactOptional(),
      userId: z.number().nullable().exactOptional(),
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
  .input(z.object({ requestId: z.string() }))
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
  .input(z.object({ requestId: z.string().meta({ examples: ['1'] }) }))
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
    z.object({
      requestId: z.string().meta({ examples: ['1'] }),
      status: z.enum(['approve', 'decline']),
    }),
  )
  .output(MediaRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
