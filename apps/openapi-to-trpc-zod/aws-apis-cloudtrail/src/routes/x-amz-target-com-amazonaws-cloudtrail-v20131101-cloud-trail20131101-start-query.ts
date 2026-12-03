import { initTRPC, TRPCError } from '@trpc/server'
import { StartQueryRequestSchema, StartQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQueryRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101StartQuery: t.procedure
      .input(StartQueryRequestSchema)
      .output(StartQueryResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
