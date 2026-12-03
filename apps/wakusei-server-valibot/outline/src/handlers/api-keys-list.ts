import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      SortingSchema,
      v.partial(
        v.object({
          userId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to keys belonging to this user (admin only).'),
          ),
          query: v.pipe(
            v.string(),
            v.description('Filter to keys whose name matches this search term.'),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(ApiKeySchema),
        pagination: PaginationSchema,
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
