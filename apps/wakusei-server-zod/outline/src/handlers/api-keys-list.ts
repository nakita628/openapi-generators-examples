import { os } from '@orpc/server'
import * as z from 'zod'
import { ApiKeySchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

export const postApiKeysList = os
  .route({
    method: 'POST',
    path: '/apiKeys.list',
    tags: ['ApiKeys'],
    summary: 'List API keys',
    description:
      'List API keys for the authenticated user, or for all users in the workspace when called by an administrator. The secret key `value` is never included in this response.',
  })
  .input(
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        userId: z
          .uuid()
          .meta({ description: 'Filter to keys belonging to this user (admin only).' })
          .exactOptional(),
        query: z
          .string()
          .meta({ description: 'Filter to keys whose name matches this search term.' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(ApiKeySchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
