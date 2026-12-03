import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRulesOfIpGroupRequestSchema, UpdateRulesOfIpGroupResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateRulesOfIpGroupRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateRulesOfIpGroup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRulesOfIpGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRulesOfIpGroupResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
