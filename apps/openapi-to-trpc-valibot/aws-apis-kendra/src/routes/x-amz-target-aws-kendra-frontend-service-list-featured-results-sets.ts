import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListFeaturedResultsSetsRequestSchema,
  ListFeaturedResultsSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListFeaturedResultsSetsRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListFeaturedResultsSets: t.procedure
    .input(ListFeaturedResultsSetsRequestSchema)
    .output(ListFeaturedResultsSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
