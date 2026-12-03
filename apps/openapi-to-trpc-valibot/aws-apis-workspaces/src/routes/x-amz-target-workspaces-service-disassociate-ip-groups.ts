import { initTRPC, TRPCError } from '@trpc/server'
import { DisassociateIpGroupsRequestSchema, DisassociateIpGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDisassociateIpGroupsRouter = t.router({
  postXAmzTargetWorkspacesServiceDisassociateIpGroups: t.procedure
    .input(DisassociateIpGroupsRequestSchema)
    .output(DisassociateIpGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
