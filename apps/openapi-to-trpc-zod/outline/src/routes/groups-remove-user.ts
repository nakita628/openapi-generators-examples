import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupSchema } from '../components'

const t = initTRPC.create()

export const groupsRemoveUserRouter = t.router({
  postGroupsRemoveUser: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the group' }),
        userId: z.uuid().meta({ description: 'Identifier for the user to remove from the group' }),
      }),
    )
    .output(
      z.object({
        data: z.object({ groups: z.array(GroupSchema).exactOptional() }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
