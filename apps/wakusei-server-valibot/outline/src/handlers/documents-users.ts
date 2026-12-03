import { os } from '@orpc/server'
import * as v from 'valibot'
import { PaginationSchema, PolicySchema, UserSchema } from '../components'

export const postDocumentsUsers = os
  .route({
    method: 'POST',
    path: '/documents.users',
    tags: ['Documents'],
    summary: 'List document users',
    description:
      'All users with access to a document. To list only users with direct membership to the document use `documents.memberships`',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        v.metadata({ examples: ['hDYep1TPAM'] }),
      ),
      query: v.optional(
        v.pipe(v.string(), v.description('If set, will filter the results by user name.')),
      ),
      userId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('If set, will filter the results to a specific user.'),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.array(UserSchema),
        pagination: PaginationSchema,
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
