import { initTRPC, TRPCError } from '@trpc/server'
import { CancelQueryRequestSchema, CancelQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQueryRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CancelQuery: t.procedure
      .input(CancelQueryRequestSchema)
      .output(CancelQueryResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
