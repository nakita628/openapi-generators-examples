import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListGameServerGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftListGameServerGroupsRouter = t.router({
  postXAmzTargetGameLiftListGameServerGroups: t.procedure
    .input(v.partial(v.object({ Limit: v.string(), NextToken: v.string() })))
    .output(ListGameServerGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
