import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.intersection(
      PaginationSchema,
      z.object({
        groupId: z
          .uuid()
          .meta({ description: 'Filter to memberships for a specific group.' })
          .exactOptional(),
      }),
    ),
  )
  .output(
    z.object({
      data: z
        .object({
          groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
          groups: z.array(GroupSchema).exactOptional(),
          documents: z.array(DocumentSchema).exactOptional(),
        })
        .exactOptional(),
      pagination: PaginationSchema.exactOptional(),
      policies: z.array(PolicySchema).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
