import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentSchema,
  GroupMembershipSchema,
  GroupSchema,
  PaginationSchema,
  PolicySchema,
} from '../components'

const t = initTRPC.create()

export const groupMembershipsListRouter = t.router({
  postGroupMembershipsList: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
