import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisassociateIpGroupsRequestSchema, DisassociateIpGroupsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDisassociateIpGroupsRouter = t.router({
  postXAmzTargetWorkspacesServiceDisassociateIpGroups: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateIpGroupsRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateIpGroupsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
