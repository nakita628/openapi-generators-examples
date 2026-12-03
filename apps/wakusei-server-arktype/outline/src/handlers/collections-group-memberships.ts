import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(PaginationSchema).and(
      type({
        id: type('string.uuid').describe('Identifier for the collection'),
        'query?': type('string').describe('Filter memberships by group names'),
        'permission?': PermissionSchema,
      }),
    ),
  )
  .output(
    type({
      'data?': type({
        'groups?': type(GroupSchema).array(),
        'collectionGroupMemberships?': type(CollectionGroupMembershipSchema).array(),
      }),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
