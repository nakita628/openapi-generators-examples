import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          groupId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Filter to memberships for a specific group.'),
          ),
        }),
      ),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            groupMemberships: v.array(GroupMembershipSchema),
            groups: v.array(GroupSchema),
            documents: v.array(DocumentSchema),
          }),
        ),
        pagination: PaginationSchema,
        policies: v.array(PolicySchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
