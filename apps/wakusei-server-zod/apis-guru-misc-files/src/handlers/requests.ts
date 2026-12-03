import { os } from '@orpc/server'
import * as z from 'zod'
import { RequestEntitySchema } from '../components'

export const getRequests = os
  .route({
    method: 'GET',
    path: '/requests',
    tags: ['requests'],
    summary: 'List Requests',
    description: 'List Requests',
    successDescription: 'A list of Requests objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      mine: z.stringbool().exactOptional(),
      path: z.string().exactOptional(),
    }),
  )
  .output(z.array(RequestEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRequests = os
  .route({
    method: 'POST',
    path: '/requests',
    tags: ['requests'],
    summary: 'Create Request',
    description: 'Create Request',
    successStatus: 201,
    successDescription: 'The Requests object.',
  })
  .output(RequestEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRequestsFoldersPath = os
  .route({
    method: 'GET',
    path: '/requests/folders/{path}',
    tags: ['requests'],
    summary: 'List Requests',
    description: 'List Requests',
    successDescription: 'A list of Requests objects.',
  })
  .input(
    z.object({
      path: z.string(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      mine: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(RequestEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRequestsId = os
  .route({
    method: 'DELETE',
    path: '/requests/{id}',
    tags: ['requests'],
    summary: 'Delete Request',
    description: 'Delete Request',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
