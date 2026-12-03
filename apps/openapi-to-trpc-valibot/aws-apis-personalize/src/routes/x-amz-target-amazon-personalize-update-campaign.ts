import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateCampaignRequestSchema, UpdateCampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeUpdateCampaignRouter = t.router({
  postXAmzTargetAmazonPersonalizeUpdateCampaign: t.procedure
    .input(UpdateCampaignRequestSchema)
    .output(UpdateCampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
