import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateFeaturedResultsSetRequestSchema,
  UpdateFeaturedResultsSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSetRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateFeaturedResultsSet: t.procedure
    .input(UpdateFeaturedResultsSetRequestSchema)
    .output(UpdateFeaturedResultsSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
