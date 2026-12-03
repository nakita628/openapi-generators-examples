import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupMembershipSchema, GroupSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const groupsUpdateUserRouter = t.router({
  postGroupsUpdateUser: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the group' }),
        userId: z
          .uuid()
          .meta({ description: 'Identifier for the user whose membership should be updated' }),
        permission: z
          .enum(['member', 'admin'])
          .meta({ description: 'The permission the user should have within the group' }),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            users: z.array(UserSchema).exactOptional(),
            groups: z.array(GroupSchema).exactOptional(),
            groupMemberships: z.array(GroupMembershipSchema).exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
