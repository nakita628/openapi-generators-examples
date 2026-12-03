import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateCampaignRequestSchema, CreateCampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateCampaignRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateCampaign: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCampaignRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
