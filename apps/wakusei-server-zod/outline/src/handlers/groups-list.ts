import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      z.intersection(PaginationSchema, SortingSchema),
      z.object({
        userId: z
          .uuid()
          .meta({ description: 'Filter to groups including a specific user' })
          .exactOptional(),
        externalId: z
          .uuid()
          .meta({ description: 'Filter to groups matching an external ID' })
          .exactOptional(),
        query: z
          .uuid()
          .meta({ description: 'Filter to groups matching a search query' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z
        .object({
          groups: z.array(GroupSchema).exactOptional(),
          groupMemberships: z
            .array(GroupMembershipSchema)
            .meta({
              description:
                'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
            })
            .exactOptional(),
        })
        .exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
      pagination: PaginationSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
