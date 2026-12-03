import { os } from '@orpc/server'
import { type } from 'arktype'
import { MembershipSchema, PaginationSchema, PermissionSchema, UserSchema } from '../components'

export const postCollectionsMemberships = os
  .route({
    method: 'POST',
    path: '/collections.memberships',
    tags: ['Collections'],
    summary: 'List all collection memberships',
    description:
      "This method allows you to list a collections individual memberships. It's important to note that memberships returned from this endpoint do not include group memberships.",
  })
  .input(
    type(PaginationSchema).and(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        'query?': type('string').describe('Filter memberships by user names'),
        'permission?': PermissionSchema,
      }),
    ),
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
