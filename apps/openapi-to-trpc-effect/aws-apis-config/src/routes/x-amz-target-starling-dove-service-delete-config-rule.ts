import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConfigRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceDeleteConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServiceDeleteConfigRule: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConfigRuleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
