import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFeaturedResultsSetRequestSchema,
  DescribeFeaturedResultsSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSetRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDescribeFeaturedResultsSet: t.procedure
    .input(DescribeFeaturedResultsSetRequestSchema)
    .output(DescribeFeaturedResultsSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
