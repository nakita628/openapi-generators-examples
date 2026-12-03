import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(PublicSingleSendRequestEggSchema))
    .output(Schema.toStandardSchemaV1(EmailSendStatusViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingTransactional202609SmtpTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          campaignName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          emailCampaignId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponseSmtpApiTokenViewForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTransactional202609SmtpTokens: t.procedure
    .input(Schema.toStandardSchemaV1(SmtpApiTokenRequestEggSchema))
    .output(Schema.toStandardSchemaV1(SmtpApiTokenViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMarketingTransactional202609SmtpTokensTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SmtpApiTokenViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMarketingTransactional202609SmtpTokensTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMarketingTransactional202609SmtpTokensTokenIdPasswordReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SmtpApiTokenViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
