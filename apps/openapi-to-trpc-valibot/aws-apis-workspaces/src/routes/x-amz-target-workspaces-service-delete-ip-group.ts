import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteIpGroupRequestSchema, DeleteIpGroupResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteIpGroupRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteIpGroup: t.procedure
    .input(DeleteIpGroupRequestSchema)
    .output(DeleteIpGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
