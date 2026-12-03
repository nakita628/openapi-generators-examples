import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterUsageRequestSchema, RegisterUsageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMPMeteringServiceRegisterUsageRouter = t.router({
  postXAmzTargetAWSMPMeteringServiceRegisterUsage: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterUsageRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterUsageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
