import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTrailsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrailsRouter = t.router(
  {
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTrails: t.procedure
      .input(v.partial(v.object({ NextToken: v.string() })))
      .output(ListTrailsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  },
)
