import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AssociateIpGroupsRequestSchema, AssociateIpGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceAssociateIpGroupsRouter = t.router({
  postXAmzTargetWorkspacesServiceAssociateIpGroups: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateIpGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateIpGroupsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
