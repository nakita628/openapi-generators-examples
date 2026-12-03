import { initTRPC, TRPCError } from '@trpc/server'
import { GetSessionStatusRequestSchema, GetSessionStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaGetSessionStatusRouter = t.router({
  postXAmzTargetAmazonAthenaGetSessionStatus: t.procedure
    .input(GetSessionStatusRequestSchema)
    .output(GetSessionStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
