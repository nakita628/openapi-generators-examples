import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeSeverityLevelsRequestSchema,
  DescribeSeverityLevelsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSupport20130415DescribeSeverityLevelsRouter = t.router({
  postXAmzTargetAWSSupport20130415DescribeSeverityLevels: t.procedure
    .input(DescribeSeverityLevelsRequestSchema)
    .output(DescribeSeverityLevelsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
