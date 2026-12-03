import { initTRPC, TRPCError } from '@trpc/server'
import { CreateCampaignRequestSchema, CreateCampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateCampaignRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateCampaign: t.procedure
    .input(CreateCampaignRequestSchema)
    .output(CreateCampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
