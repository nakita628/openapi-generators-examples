import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSnowballUsageRequestSchema, GetSnowballUsageResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsageRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceGetSnowballUsage: t.procedure
    .input(Schema.toStandardSchemaV1(GetSnowballUsageRequestSchema))
    .output(Schema.toStandardSchemaV1(GetSnowballUsageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
