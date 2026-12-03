import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateCampaignRequestSchema, UpdateCampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeUpdateCampaignRouter = t.router({
  postXAmzTargetAmazonPersonalizeUpdateCampaign: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateCampaignRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
