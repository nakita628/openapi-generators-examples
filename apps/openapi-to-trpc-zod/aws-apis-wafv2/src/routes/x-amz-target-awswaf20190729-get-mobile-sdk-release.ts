import { initTRPC, TRPCError } from '@trpc/server'
import { GetMobileSdkReleaseRequestSchema, GetMobileSdkReleaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729GetMobileSdkReleaseRouter = t.router({
  postXAmzTargetAWSWAF20190729GetMobileSdkRelease: t.procedure
    .input(GetMobileSdkReleaseRequestSchema)
    .output(GetMobileSdkReleaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
