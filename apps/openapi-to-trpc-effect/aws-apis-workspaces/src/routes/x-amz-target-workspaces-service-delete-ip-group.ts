import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteIpGroupRequestSchema, DeleteIpGroupResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteIpGroupRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteIpGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteIpGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteIpGroupResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
