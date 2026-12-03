import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string').describe(
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
      ),
      'query?': type('string').describe('If set, will filter the results by user name'),
      'permission?': PermissionSchema,
    }),
  )
  .output(
    type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'memberships?': type(MembershipSchema).array(),
      }),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
