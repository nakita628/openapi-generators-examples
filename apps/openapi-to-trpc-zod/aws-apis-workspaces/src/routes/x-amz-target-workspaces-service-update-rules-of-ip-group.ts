import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateRulesOfIpGroupRequestSchema, UpdateRulesOfIpGroupResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateRulesOfIpGroupRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateRulesOfIpGroup: t.procedure
    .input(UpdateRulesOfIpGroupRequestSchema)
    .output(UpdateRulesOfIpGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
