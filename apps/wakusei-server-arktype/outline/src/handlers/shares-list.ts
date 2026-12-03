import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'query?': type('string').describe('Filter to shared documents matching a search query'),
      }),
    ),
  )
  .output(
    type({
      'data?': type(ShareSchema).array(),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
