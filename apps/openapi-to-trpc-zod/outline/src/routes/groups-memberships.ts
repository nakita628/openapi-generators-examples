import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupMembershipSchema, PaginationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const groupsMembershipsRouter = t.router({
  postGroupsMemberships: t.procedure
    .input(
      z.intersection(
        PaginationSchema,
        z.object({
          id: z
            .string()
            .meta({ description: 'Group id', examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'] }),
          query: z
            .string()
            .meta({ description: 'Filter memberships by user names', examples: ['jenny'] })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
