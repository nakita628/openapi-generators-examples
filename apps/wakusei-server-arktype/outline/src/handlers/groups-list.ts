import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PolicySchema,
  SortingSchema,
} from '../components'

export const postGroupsList = os
  .route({
    method: 'POST',
    path: '/groups.list',
    tags: ['Groups'],
    summary: 'List all groups',
    description:
      'List all groups in the workspace. Groups are used to organize users and manage permissions for collections.',
  })
  .input(
    type(type(PaginationSchema).and(SortingSchema)).and(
      type({
        'userId?': type('string.uuid').describe('Filter to groups including a specific user'),
        'externalId?': type('string.uuid').describe('Filter to groups matching an external ID'),
        'query?': type('string.uuid').describe('Filter to groups matching a search query'),
      }),
    ),
  )
  .output(
    type({
      'data?': type({
        'groups?': type(GroupSchema).array(),
        'groupMemberships?': type(GroupMembershipSchema)
          .array()
          .describe(
            'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
          ),
      }),
      'policies?': type(PolicySchema).array(),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
