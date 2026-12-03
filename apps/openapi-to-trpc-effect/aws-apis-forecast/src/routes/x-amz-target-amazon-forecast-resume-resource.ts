import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResumeResourceRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastResumeResourceRouter = t.router({
  postXAmzTargetAmazonForecastResumeResource: t.procedure
    .input(Schema.toStandardSchemaV1(ResumeResourceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
