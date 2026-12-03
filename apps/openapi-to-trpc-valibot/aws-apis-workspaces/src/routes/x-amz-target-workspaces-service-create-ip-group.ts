import { initTRPC, TRPCError } from '@trpc/server'
import { CreateIpGroupRequestSchema, CreateIpGroupResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateIpGroupRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateIpGroup: t.procedure
    .input(CreateIpGroupRequestSchema)
    .output(CreateIpGroupResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
