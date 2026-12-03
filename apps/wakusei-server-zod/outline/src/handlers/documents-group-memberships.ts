import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      PaginationSchema,
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by group names' })
          .exactOptional(),
        permission: PermissionSchema.exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z
        .object({
          groups: z.array(GroupSchema).exactOptional(),
          groupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
        })
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
