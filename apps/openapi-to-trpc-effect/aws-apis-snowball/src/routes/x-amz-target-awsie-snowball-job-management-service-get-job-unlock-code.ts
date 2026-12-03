import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetJobUnlockCodeRequestSchema, GetJobUnlockCodeResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCodeRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceGetJobUnlockCode: t.procedure
    .input(Schema.toStandardSchemaV1(GetJobUnlockCodeRequestSchema))
    .output(Schema.toStandardSchemaV1(GetJobUnlockCodeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
