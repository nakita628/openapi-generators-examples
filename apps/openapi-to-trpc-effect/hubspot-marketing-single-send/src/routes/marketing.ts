import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmailSendStatusViewSchema, PublicSingleSendRequestEggSchema } from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  postMarketingEmailCampaigns202609SingleSend: t.procedure
    .input(Schema.toStandardSchemaV1(PublicSingleSendRequestEggSchema))
    .output(Schema.toStandardSchemaV1(EmailSendStatusViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
