import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListGameServerGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListGameServerGroupsRouter = t.router({
  postXAmzTargetGameLiftListGameServerGroups: t.procedure
    .input(z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }))
    .output(ListGameServerGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
