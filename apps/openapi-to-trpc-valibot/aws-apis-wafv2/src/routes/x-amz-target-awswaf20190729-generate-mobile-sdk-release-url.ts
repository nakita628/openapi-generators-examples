import { initTRPC, TRPCError } from '@trpc/server'
import {
  GenerateMobileSdkReleaseUrlRequestSchema,
  GenerateMobileSdkReleaseUrlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlRouter = t.router({
  postXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrl: t.procedure
    .input(GenerateMobileSdkReleaseUrlRequestSchema)
    .output(GenerateMobileSdkReleaseUrlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
