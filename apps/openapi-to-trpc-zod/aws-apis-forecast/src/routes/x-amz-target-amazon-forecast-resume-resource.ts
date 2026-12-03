import { initTRPC, TRPCError } from '@trpc/server'
import { ResumeResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastResumeResourceRouter = t.router({
  postXAmzTargetAmazonForecastResumeResource: t.procedure
    .input(ResumeResourceRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
