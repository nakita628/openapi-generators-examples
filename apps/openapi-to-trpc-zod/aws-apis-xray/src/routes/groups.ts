import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const GroupsRouter = t.router({
  postGroups: t.procedure
    .input(z.object({ NextToken: z.string().exactOptional() }))
    .output(GetGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
