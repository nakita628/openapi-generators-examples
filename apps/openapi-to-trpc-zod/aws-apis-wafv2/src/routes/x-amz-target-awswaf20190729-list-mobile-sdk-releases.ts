import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListMobileSdkReleasesRequestSchema,
  ListMobileSdkReleasesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListMobileSdkReleasesRouter = t.router({
  postXAmzTargetAWSWAF20190729ListMobileSdkReleases: t.procedure
    .input(ListMobileSdkReleasesRequestSchema)
    .output(ListMobileSdkReleasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
