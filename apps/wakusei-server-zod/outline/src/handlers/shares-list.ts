import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationSchema, PolicySchema, ShareSchema, SortingSchema } from '../components'

export const postSharesList = os
  .route({
    method: 'POST',
    path: '/shares.list',
    tags: ['Shares'],
    summary: 'List all shares',
    description: 'List all share links in the workspace.',
  })
  .input(
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        query: z
          .string()
          .meta({ description: 'Filter to shared documents matching a search query' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z.array(ShareSchema).exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
