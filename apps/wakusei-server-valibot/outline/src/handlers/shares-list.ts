import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          query: v.pipe(
            v.string(),
            v.description('Filter to shared documents matching a search query'),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(ShareSchema),
        policies: v.array(PolicySchema),
        pagination: PaginationSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
