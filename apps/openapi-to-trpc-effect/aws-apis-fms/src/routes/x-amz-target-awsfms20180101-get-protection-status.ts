import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetProtectionStatusRequestSchema, GetProtectionStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetProtectionStatusRouter = t.router({
  postXAmzTargetAWSFMS20180101GetProtectionStatus: t.procedure
    .input(Schema.toStandardSchemaV1(GetProtectionStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(GetProtectionStatusResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
