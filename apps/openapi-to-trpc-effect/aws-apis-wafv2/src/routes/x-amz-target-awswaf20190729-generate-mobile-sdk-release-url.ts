import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GenerateMobileSdkReleaseUrlRequestSchema,
  GenerateMobileSdkReleaseUrlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlRouter = t.router({
  postXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrl: t.procedure
    .input(Schema.toStandardSchemaV1(GenerateMobileSdkReleaseUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(GenerateMobileSdkReleaseUrlResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
