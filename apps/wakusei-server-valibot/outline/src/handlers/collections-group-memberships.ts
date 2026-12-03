import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CollectionGroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../components'

export const postCollectionsGroupMemberships = os
  .route({
    method: 'POST',
    path: '/collections.group_memberships',
    tags: ['Collections'],
    summary: 'List all collection group members',
    description:
      'This method allows you to list a collections group memberships. This is the list of groups that have been given access to the collection.',
  })
  .input(
    v.intersect([
      PaginationSchema,
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the collection'),
        ),
        query: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter memberships by group names'),
            v.metadata({ examples: ['developers'] }),
          ),
        ),
        permission: v.optional(PermissionSchema),
      }),
    ]),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            groups: v.array(GroupSchema),
            collectionGroupMemberships: v.array(CollectionGroupMembershipSchema),
          }),
        ),
        pagination: PaginationSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
