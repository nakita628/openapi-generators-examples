import { os } from '@orpc/server'
import * as v from 'valibot'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

export const postDocumentsMemberships = os
  .route({
    method: 'POST',
    path: '/documents.memberships',
    tags: ['Documents'],
    summary: 'List document memberships',
    description:
      'Users with direct membership to a document. To list all users with access to a document use `documents.users`.',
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
        v.pipe(v.string(), v.description('If set, will filter the results by user name')),
      ),
      permission: v.optional(PermissionSchema),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({ users: v.array(UserSchema), memberships: v.array(MembershipSchema) }),
        ),
        pagination: PaginationSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
