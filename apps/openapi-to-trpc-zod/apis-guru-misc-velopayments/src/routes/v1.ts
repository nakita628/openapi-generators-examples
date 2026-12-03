import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccessTokenResponseSchema,
  AccessTokenValidationRequestSchema,
  AuthResponseSchema,
  CategorySchema,
  CreatePayorLinkRequestSchema,
  CreateWebhookRequestSchema,
  FundingResponseSchema,
  GetFundingsResponseSchema,
  GetPayoutStatisticsSchema,
  PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema,
  PaymentChannelRulesResponseSchema,
  PaymentDeltaResponseV1Schema,
  PayorBrandingResponseSchema,
  PayorCreateApiKeyResponseSchema,
  PayorLinksResponseSchema,
  PayorV1Schema,
  PingResponseSchema,
  ResetPasswordRequestSchema,
  SupportedCountriesResponseSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Authenticate: t.procedure
    .input(z.object({ grant_type: z.string().default('client_credentials').exactOptional() }))
    .output(AuthResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DeltasFundings: t.procedure
    .input(
      z.object({
        payorId: z.uuid(),
        updatedSince: z.iso.datetime({ offset: true }),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
      }),
    )
    .output(PageResourceFundingPayorStatusAuditResponseFundingPayorStatusAuditResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DeltasPayments: t.procedure
    .input(
      z.object({
        payorId: z.uuid(),
        updatedSince: z.iso.datetime({ offset: true }),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(PaymentDeltaResponseV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FundingsFundingId: t.procedure
    .input(z.object({ fundingId: z.uuid() }))
    .output(FundingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Logout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PasswordReset: t.procedure.input(ResetPasswordRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentChannelRules: t.procedure.output(PaymentChannelRulesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentauditFundings: t.procedure
    .input(
      z.object({
        payorId: z.uuid(),
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(GetFundingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentauditPayoutStatistics: t.procedure
    .input(z.object({ payorId: z.uuid().exactOptional() }))
    .output(GetPayoutStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentsPaymentIdWithdraw: t.procedure
    .input(
      z.object({
        paymentId: z.uuid(),
        reason: z
          .string()
          .min(2)
          .max(256)
          .meta({ description: 'Reason for withdrawal', examples: ['Payment submitted in error'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PayorLinks: t.procedure
    .input(
      z.object({
        descendantsOfPayor: z.uuid().exactOptional(),
        parentOfPayor: z.uuid().exactOptional(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(PayorLinksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorLinks: t.procedure.input(CreatePayorLinkRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PayorsPayorId: t.procedure
    .input(z.object({ payorId: z.uuid() }))
    .output(PayorV1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorsPayorIdApplications: t.procedure
    .input(
      z.object({
        payorId: z.uuid(),
        description: z
          .string()
          .min(2)
          .max(1024)
          .nullable()
          .meta({
            description: 'Description of the application.',
            examples: ['SAP Application integration'],
          })
          .exactOptional(),
        name: z
          .string()
          .min(2)
          .max(100)
          .meta({ description: 'The name of the application.', examples: ['SAP'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorsPayorIdApplicationsApplicationIdKeys: t.procedure
    .input(
      z.object({
        payorId: z.uuid(),
        applicationId: z.uuid(),
        description: z
          .string()
          .min(2)
          .max(1024)
          .nullable()
          .meta({
            description: 'Description of the key.',
            examples: ['Key for iOS mobile application'],
          })
          .exactOptional(),
        name: z
          .string()
          .min(2)
          .max(100)
          .meta({ description: 'A name for the key.', examples: ['iOS Key'] }),
        roles: z
          .array(
            z
              .enum(['velo.payor.admin', 'velo.payor.support'])
              .meta({ description: 'Name of role' }),
          )
          .length(1)
          .meta({
            description:
              '<p>A role to assign to the key.</p>\n<p>If you want your API key to have write access then assign the role velo.payor.admin</p>\n<p>A later version will change this property from a list to string</p>\n',
            examples: [['velo.payor.admin']],
          }),
      }),
    )
    .output(PayorCreateApiKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PayorsPayorIdBranding: t.procedure
    .input(z.object({ payorId: z.uuid() }))
    .output(PayorBrandingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorsPayorIdBrandingLogos: t.procedure
    .input(z.object({ payorId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayorsPayorIdReminderEmailsUpdate: t.procedure
    .input(z.object({ payorId: z.uuid(), reminderEmailsOptOut: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourceAccountsSourceAccountIdNotifications: t.procedure
    .input(
      z.object({
        sourceAccountId: z.uuid(),
        minimumBalance: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(9999999999n))
          .meta({ description: 'Amount to set as minimum balance in minor units' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SupportedCountries: t.procedure.output(SupportedCountriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Validate: t.procedure
    .input(AccessTokenValidationRequestSchema)
    .output(AccessTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Webhooks: t.procedure
    .input(
      z.object({
        page: z.int32().default(1).exactOptional(),
        pageSize: z.int32().min(1).max(100).default(25).exactOptional(),
        payorId: z.uuid(),
      }),
    )
    .output(WebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Webhooks: t.procedure.input(CreateWebhookRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1WebhooksWebhookId: t.procedure
    .input(z.object({ webhookId: z.uuid() }))
    .output(WebhookResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhookId: z.uuid(),
        authorizationHeader: z
          .string()
          .regex(/.*/)
          .min(4)
          .max(1000)
          .nullable()
          .meta({ description: 'the authorization header to include with the notification.' })
          .exactOptional(),
        categories: z
          .array(CategorySchema)
          .nullable()
          .meta({ description: 'The notification categories to enable.' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({ description: 'whether the webhook is enabled.' })
          .exactOptional(),
        webhookUrl: z
          .string()
          .min(6)
          .max(2000)
          .meta({ description: 'the webhook URL to use.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebhooksWebhookIdPing: t.procedure
    .input(z.object({ webhookId: z.uuid() }))
    .output(PingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
