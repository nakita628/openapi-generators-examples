import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetComplianceDetailRequestSchema, GetComplianceDetailResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetComplianceDetailRouter = t.router({
  postXAmzTargetAWSFMS20180101GetComplianceDetail: t.procedure
    .input(Schema.toStandardSchemaV1(GetComplianceDetailRequestSchema))
    .output(Schema.toStandardSchemaV1(GetComplianceDetailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
