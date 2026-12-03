import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'userId?': type('string.uuid').describe(
          'Filter to keys belonging to this user (admin only).',
        ),
        'query?': type('string').describe('Filter to keys whose name matches this search term.'),
      }),
    ),
  )
  .output(
    type({
      'data?': type(ApiKeySchema).array(),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
