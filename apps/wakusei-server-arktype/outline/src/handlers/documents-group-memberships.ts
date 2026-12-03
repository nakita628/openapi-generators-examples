import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CollectionGroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PermissionSchema,
} from '../components'

export const postDocumentsGroupMemberships = os
  .route({
    method: 'POST',
    path: '/documents.group_memberships',
    tags: ['Documents'],
    summary: 'List document group memberships',
    description: "This method allows you to list a document's group memberships.",
  })
  .input(
    type(PaginationSchema).and(
      type({
        id: type('string').describe(
          'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
        ),
        'query?': type('string').describe('Filter memberships by group names'),
        'permission?': PermissionSchema,
      }),
    ),
  )
  .output(
    type({
      'data?': type({
        'groups?': type(GroupSchema).array(),
        'groupMemberships?': type(CollectionGroupMembershipSchema).array(),
      }),
      'pagination?': PaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
