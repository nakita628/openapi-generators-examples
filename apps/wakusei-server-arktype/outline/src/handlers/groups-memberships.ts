import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupMembershipSchema, PaginationSchema, UserSchema } from '../components'

export const postGroupsMemberships = os
  .route({
    method: 'POST',
    path: '/groups.memberships',
    tags: ['Groups'],
    summary: 'List all group members',
    description: 'List and filter all the members in a group.',
  })
  .input(
    type(PaginationSchema).and(
      type({
        id: type('string').describe('Group id'),
        'query?': type('string').describe('Filter memberships by user names'),
      }),
    ),
  )
  .output(
    type({
      'data?': type({
        'users?': type(UserSchema).array(),
        'groupMemberships?': type(GroupMembershipSchema).array(),
      }),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
