import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      PaginationSchema,
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
        query: v.optional(v.pipe(v.string(), v.description('Filter memberships by group names'))),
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
            groupMemberships: v.array(CollectionGroupMembershipSchema),
          }),
        ),
        pagination: PaginationSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
