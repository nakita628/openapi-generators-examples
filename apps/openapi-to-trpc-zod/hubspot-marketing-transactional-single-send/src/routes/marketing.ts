import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponseSmtpApiTokenViewForwardPagingSchema,
  EmailSendStatusViewSchema,
  PublicSingleSendRequestEggSchema,
  SmtpApiTokenRequestEggSchema,
  SmtpApiTokenViewSchema,
} from '../components'

const t = initTRPC.create()

export const marketingRouter = t.router({
  postMarketingTransactional202609SingleEmailSend: t.procedure
    .input(PublicSingleSendRequestEggSchema)
    .output(EmailSendStatusViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingTransactional202609SmtpTokens: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        campaignName: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        emailCampaignId: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponseSmtpApiTokenViewForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTransactional202609SmtpTokens: t.procedure
    .input(SmtpApiTokenRequestEggSchema)
    .output(SmtpApiTokenViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingTransactional202609SmtpTokensTokenId: t.procedure
    .input(z.object({ tokenId: z.string().meta({ examples: [null] }) }))
    .output(SmtpApiTokenViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingTransactional202609SmtpTokensTokenId: t.procedure
    .input(z.object({ tokenId: z.string().meta({ examples: [null] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTransactional202609SmtpTokensTokenIdPasswordReset: t.procedure
    .input(z.object({ tokenId: z.string().meta({ examples: [null] }) }))
    .output(SmtpApiTokenViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
