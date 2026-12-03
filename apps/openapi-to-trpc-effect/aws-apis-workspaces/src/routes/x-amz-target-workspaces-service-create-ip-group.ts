import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateIpGroupRequestSchema, CreateIpGroupResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateIpGroupRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateIpGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateIpGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateIpGroupResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
