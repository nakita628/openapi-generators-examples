import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetMobileSdkReleaseRequestSchema, GetMobileSdkReleaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetMobileSdkReleaseRouter = t.router({
  postXAmzTargetAWSWAF20190729GetMobileSdkRelease: t.procedure
    .input(Schema.toStandardSchemaV1(GetMobileSdkReleaseRequestSchema))
    .output(Schema.toStandardSchemaV1(GetMobileSdkReleaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
