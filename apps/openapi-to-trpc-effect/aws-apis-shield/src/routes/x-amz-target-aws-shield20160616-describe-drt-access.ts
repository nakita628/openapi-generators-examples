import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDRTAccessRequestSchema, DescribeDRTAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShield20160616DescribeDRTAccessRouter = t.router({
  postXAmzTargetAWSShield20160616DescribeDRTAccess: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDRTAccessRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDRTAccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
