import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DocumentSchema,
  GroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PolicySchema,
} from '../components'

export const postGroupMembershipsList = os
  .route({
    method: 'POST',
    path: '/groupMemberships.list',
    tags: ['GroupMemberships'],
    summary: 'List group memberships',
    description:
      'List the documents that have been shared with groups the authenticated user belongs to, along with the associated group membership records.',
  })
  .input(
    type(PaginationSchema).and(
      type({
        'groupId?': type('string.uuid').describe('Filter to memberships for a specific group.'),
      }),
    ),
  )
  .output(
    type({
      'data?': type({
        'groupMemberships?': type(GroupMembershipSchema).array(),
        'groups?': type(GroupSchema).array(),
        'documents?': type(DocumentSchema).array(),
      }),
      'pagination?': PaginationSchema,
      'policies?': type(PolicySchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
