import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      PaginationSchema,
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the collection' }),
        query: z
          .string()
          .meta({ description: 'Filter memberships by group names', examples: ['developers'] })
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
          collectionGroupMemberships: z.array(CollectionGroupMembershipSchema).exactOptional(),
        })
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
