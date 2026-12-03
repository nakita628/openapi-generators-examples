import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTrailsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrailsRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrails: t.procedure
      .input(z.object({ NextToken: z.string().exactOptional() }))
      .output(ListTrailsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
