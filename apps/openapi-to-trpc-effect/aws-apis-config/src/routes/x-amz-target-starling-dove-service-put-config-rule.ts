import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutConfigRuleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServicePutConfigRuleRouter = t.router({
  postXAmzTargetStarlingDoveServicePutConfigRule: t.procedure
    .input(Schema.toStandardSchemaV1(PutConfigRuleRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
