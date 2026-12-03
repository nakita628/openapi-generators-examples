import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      mine: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      path: v.optional(v.string()),
    }),
  )
  .output(v.array(RequestEntitySchema))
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
    v.object({
      path: v.string(),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      mine: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(RequestEntitySchema))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
