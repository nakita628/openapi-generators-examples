import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          campaignName: v.pipe(v.string(), v.metadata({ examples: [null] })),
          emailCampaignId: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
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
    .input(v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(SmtpApiTokenViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingTransactional202609SmtpTokensTokenId: t.procedure
    .input(v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTransactional202609SmtpTokensTokenIdPasswordReset: t.procedure
    .input(v.object({ tokenId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(SmtpApiTokenViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
