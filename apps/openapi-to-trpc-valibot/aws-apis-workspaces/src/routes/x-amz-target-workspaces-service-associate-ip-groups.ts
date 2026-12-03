import { initTRPC, TRPCError } from '@trpc/server'
import { AssociateIpGroupsRequestSchema, AssociateIpGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceAssociateIpGroupsRouter = t.router({
  postXAmzTargetWorkspacesServiceAssociateIpGroups: t.procedure
    .input(AssociateIpGroupsRequestSchema)
    .output(AssociateIpGroupsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
