import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountLinkSchema,
  AccountSchema,
  ApplePayDomainSchema,
  ApplicationFeeSchema,
  AppsSecretSchema,
  BalanceSchema,
  BalanceTransactionSchema,
  BankAccountSchema,
  BillingPortalConfigurationSchema,
  BillingPortalSessionSchema,
  CapabilitySchema,
  CardSchema,
  CashBalanceSchema,
  ChargeSchema,
  CheckoutSessionSchema,
  CountrySpecSchema,
  CouponSchema,
  CreditNoteLineItemSchema,
  CreditNoteSchema,
  CustomerBalanceTransactionSchema,
  CustomerCashBalanceTransactionSchema,
  CustomerSchema,
  DeletedAccountSchema,
  DeletedApplePayDomainSchema,
  DeletedCouponSchema,
  DeletedCustomerSchema,
  DeletedDiscountSchema,
  DeletedExternalAccountSchema,
  DeletedInvoiceSchema,
  DeletedInvoiceitemSchema,
  DeletedPaymentSourceSchema,
  DeletedPersonSchema,
  DeletedPlanSchema,
  DeletedProductSchema,
  DeletedRadarValueListItemSchema,
  DeletedRadarValueListSchema,
  DeletedSubscriptionItemSchema,
  DeletedTaxIdSchema,
  DeletedTerminalConfigurationSchema,
  DeletedTerminalLocationSchema,
  DeletedTerminalReaderSchema,
  DeletedTestHelpersTestClockSchema,
  DeletedWebhookEndpointSchema,
  DiscountSchema,
  DisputeSchema,
  EphemeralKeySchema,
  EventSchema,
  ExchangeRateSchema,
  ExternalAccountSchema,
  FeeRefundSchema,
  FileLinkSchema,
  FileSchema,
  FinancialConnectionsAccountOwnerSchema,
  FinancialConnectionsAccountSchema,
  FinancialConnectionsSessionSchema,
  FundingInstructionsSchema,
  IdentityVerificationReportSchema,
  IdentityVerificationSessionSchema,
  InvoiceSchema,
  InvoiceitemSchema,
  IssuingAuthorizationSchema,
  IssuingCardSchema,
  IssuingCardholderSchema,
  IssuingDisputeSchema,
  IssuingSettlementSchema,
  IssuingTransactionSchema,
  ItemSchema,
  LineItemSchema,
  LoginLinkSchema,
  MandateSchema,
  PaymentIntentSchema,
  PaymentLinkSchema,
  PaymentMethodSchema,
  PaymentSourceSchema,
  PayoutSchema,
  PersonSchema,
  PlanSchema,
  PriceSchema,
  ProductSchema,
  PromotionCodeSchema,
  QuoteSchema,
  RadarEarlyFraudWarningSchema,
  RadarValueListItemSchema,
  RadarValueListSchema,
  RefundSchema,
  ReportingReportRunSchema,
  ReportingReportTypeSchema,
  ReviewSchema,
  ScheduledQueryRunSchema,
  SetupAttemptSchema,
  SetupIntentSchema,
  ShippingRateSchema,
  SourceMandateNotificationSchema,
  SourceSchema,
  SourceTransactionSchema,
  SubscriptionItemSchema,
  SubscriptionScheduleSchema,
  SubscriptionSchema,
  TaxCodeSchema,
  TaxIdSchema,
  TaxRateSchema,
  TerminalConfigurationSchema,
  TerminalConnectionTokenSchema,
  TerminalLocationSchema,
  TerminalReaderSchema,
  TestHelpersTestClockSchema,
  TokenSchema,
  TopupSchema,
  TransferReversalSchema,
  TransferSchema,
  TreasuryCreditReversalSchema,
  TreasuryDebitReversalSchema,
  TreasuryFinancialAccountFeaturesSchema,
  TreasuryFinancialAccountSchema,
  TreasuryInboundTransferSchema,
  TreasuryOutboundPaymentSchema,
  TreasuryOutboundTransferSchema,
  TreasuryReceivedCreditSchema,
  TreasuryReceivedDebitSchema,
  TreasuryTransactionEntrySchema,
  TreasuryTransactionSchema,
  UsageRecordSchema,
  UsageRecordSummarySchema,
  WebhookEndpointSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Account: t.procedure
    .input(z.object({ expand: z.array(z.string().max(5000)).exactOptional() }))
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountLinks: t.procedure.output(AccountLinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Accounts: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(AccountSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/accounts/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accounts: t.procedure.output(AccountSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountsAccount: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(AccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccount: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccount: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(DeletedAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountBankAccounts: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountBankAccountsId: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        id: z.string(),
      }),
    )
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountBankAccountsId: t.procedure
    .input(z.object({ account: z.string().max(5000), id: z.string() }))
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountBankAccountsId: t.procedure
    .input(z.object({ account: z.string().max(5000), id: z.string() }))
    .output(DeletedExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountCapabilities: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(CapabilitySchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountCapabilitiesCapability: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        capability: z.string(),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(CapabilitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountCapabilitiesCapability: t.procedure
    .input(z.object({ account: z.string().max(5000), capability: z.string() }))
    .output(CapabilitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountExternalAccounts: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(z.union([BankAccountSchema, CardSchema]))
            .meta({
              description:
                'The list contains all external accounts that have been attached to the Stripe account. These may be bank accounts or cards.',
            }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountExternalAccounts: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountExternalAccountsId: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        id: z.string(),
      }),
    )
    .output(ExternalAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountExternalAccountsId: t.procedure
    .input(z.object({ account: z.string().max(5000), id: z.string() }))
    .output(ExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountExternalAccountsId: t.procedure
    .input(z.object({ account: z.string().max(5000), id: z.string() }))
    .output(DeletedExternalAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountLoginLinks: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(LoginLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountPeople: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        relationship: z
          .object({
            director: z.boolean().exactOptional(),
            executive: z.boolean().exactOptional(),
            owner: z.boolean().exactOptional(),
            representative: z.boolean().exactOptional(),
          })
          .exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PersonSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountPeople: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountPeoplePerson: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        person: z.string().max(5000),
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountPeoplePerson: t.procedure
    .input(z.object({ account: z.string().max(5000), person: z.string().max(5000) }))
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountPeoplePerson: t.procedure
    .input(z.object({ account: z.string().max(5000), person: z.string().max(5000) }))
    .output(DeletedPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountPersons: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        relationship: z
          .object({
            director: z.boolean().exactOptional(),
            executive: z.boolean().exactOptional(),
            owner: z.boolean().exactOptional(),
            representative: z.boolean().exactOptional(),
          })
          .exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PersonSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountPersons: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountPersonsPerson: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        person: z.string().max(5000),
      }),
    )
    .output(PersonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountPersonsPerson: t.procedure
    .input(z.object({ account: z.string().max(5000), person: z.string().max(5000) }))
    .output(PersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountPersonsPerson: t.procedure
    .input(z.object({ account: z.string().max(5000), person: z.string().max(5000) }))
    .output(DeletedPersonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountReject: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(AccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplePayDomains: t.procedure
    .input(
      z.object({
        domain_name: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ApplePayDomainSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/apple_pay\/domains/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplePayDomains: t.procedure.output(ApplePayDomainSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ApplePayDomainsDomain: t.procedure
    .input(
      z.object({
        domain: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(ApplePayDomainSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ApplePayDomainsDomain: t.procedure
    .input(z.object({ domain: z.string().max(5000) }))
    .output(DeletedApplePayDomainSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplicationFees: t.procedure
    .input(
      z.object({
        charge: z.string().max(5000).exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ApplicationFeeSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/application_fees/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplicationFeesFeeRefundsId: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        fee: z.string().max(5000),
        id: z.string().max(5000),
      }),
    )
    .output(FeeRefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationFeesFeeRefundsId: t.procedure
    .input(z.object({ fee: z.string().max(5000), id: z.string().max(5000) }))
    .output(FeeRefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplicationFeesId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(ApplicationFeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationFeesIdRefund: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(ApplicationFeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ApplicationFeesIdRefunds: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        id: z.string().max(5000),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(FeeRefundSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ApplicationFeesIdRefunds: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(FeeRefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppsSecrets: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        scope: z.object({
          type: z.enum(['account', 'user']),
          user: z.string().max(5000).exactOptional(),
        }),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(AppsSecretSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/apps\/secrets/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppsSecrets: t.procedure.output(AppsSecretSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AppsSecretsDelete: t.procedure.output(AppsSecretSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AppsSecretsFind: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        name: z.string().max(5000),
        scope: z.object({
          type: z.enum(['account', 'user']),
          user: z.string().max(5000).exactOptional(),
        }),
      }),
    )
    .output(AppsSecretSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Balance: t.procedure
    .input(z.object({ expand: z.array(z.string().max(5000)).exactOptional() }))
    .output(BalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BalanceHistory: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        currency: z.string().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        payout: z.string().max(5000).exactOptional(),
        source: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        type: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(BalanceTransactionSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/balance_transactions/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BalanceHistoryId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(BalanceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BalanceTransactions: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        currency: z.string().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        payout: z.string().max(5000).exactOptional(),
        source: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        type: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(BalanceTransactionSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/balance_transactions/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BalanceTransactionsId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(BalanceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingPortalConfigurations: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        is_default: z.boolean().exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(BillingPortalConfigurationSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/billing_portal\/configurations/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPortalConfigurations: t.procedure
    .output(BillingPortalConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingPortalConfigurationsConfiguration: t.procedure
    .input(
      z.object({
        configuration: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(BillingPortalConfigurationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPortalConfigurationsConfiguration: t.procedure
    .input(z.object({ configuration: z.string().max(5000) }))
    .output(BillingPortalConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPortalSessions: t.procedure.output(BillingPortalSessionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Charges: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        payment_intent: z.string().max(5000).exactOptional(),
        starting_after: z.string().exactOptional(),
        transfer_group: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ChargeSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/charges/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Charges: t.procedure.output(ChargeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ChargesSearch: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        page: z.string().max(5000).exactOptional(),
        query: z.string().max(5000),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ChargeSchema),
          has_more: z.boolean(),
          next_page: z.string().max(5000).nullable().exactOptional(),
          object: z
            .literal('search_result')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value.",
            }),
          total_count: z
            .int()
            .meta({
              description:
                'The total number of objects that match the query, only accurate up to 10,000.',
            })
            .exactOptional(),
          url: z.string().max(5000),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargesCharge: t.procedure
    .input(
      z.object({
        charge: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesCharge: t.procedure
    .input(z.object({ charge: z.string().max(5000) }))
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeCapture: t.procedure
    .input(z.object({ charge: z.string().max(5000) }))
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargesChargeDispute: t.procedure
    .input(
      z.object({
        charge: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(DisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeDispute: t.procedure
    .input(z.object({ charge: z.string().max(5000) }))
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeDisputeClose: t.procedure
    .input(z.object({ charge: z.string().max(5000) }))
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeRefund: t.procedure
    .input(z.object({ charge: z.string().max(5000) }))
    .output(ChargeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargesChargeRefunds: t.procedure
    .input(
      z.object({
        charge: z.string(),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(RefundSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeRefunds: t.procedure
    .input(z.object({ charge: z.string().max(5000) }))
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargesChargeRefundsRefund: t.procedure
    .input(
      z.object({
        charge: z.string(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        refund: z.string(),
      }),
    )
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ChargesChargeRefundsRefund: t.procedure
    .input(z.object({ charge: z.string(), refund: z.string() }))
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CheckoutSessions: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000).exactOptional(),
        customer_details: z.object({ email: z.string() }).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        payment_intent: z.string().max(5000).exactOptional(),
        payment_link: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        subscription: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(CheckoutSessionSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CheckoutSessions: t.procedure.output(CheckoutSessionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CheckoutSessionsSession: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        session: z.string().max(66),
      }),
    )
    .output(CheckoutSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CheckoutSessionsSessionExpire: t.procedure
    .input(z.object({ session: z.string().max(5000) }))
    .output(CheckoutSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CheckoutSessionsSessionLineItems: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        session: z.string().max(5000),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ItemSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountrySpecs: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(CountrySpecSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/country_specs/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CountrySpecsCountry: t.procedure
    .input(
      z.object({
        country: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(CountrySpecSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Coupons: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(CouponSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/coupons/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Coupons: t.procedure.output(CouponSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CouponsCoupon: t.procedure
    .input(
      z.object({
        coupon: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(CouponSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CouponsCoupon: t.procedure
    .input(z.object({ coupon: z.string().max(5000) }))
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CouponsCoupon: t.procedure
    .input(z.object({ coupon: z.string().max(5000) }))
    .output(DeletedCouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditNotes: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        invoice: z.string().max(5000).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(CreditNoteSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditNotes: t.procedure.output(CreditNoteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CreditNotesPreview: t.procedure
    .input(
      z.object({
        amount: z.int().exactOptional(),
        credit_amount: z.int().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        invoice: z.string().max(5000),
        lines: z
          .array(
            z.object({
              amount: z.int().exactOptional(),
              description: z.string().max(5000).exactOptional(),
              invoice_line_item: z.string().max(5000).exactOptional(),
              quantity: z.int().exactOptional(),
              tax_rates: z.union([z.array(z.string().max(5000)), z.literal('')]).exactOptional(),
              type: z.enum(['custom_line_item', 'invoice_line_item']),
              unit_amount: z.int().exactOptional(),
              unit_amount_decimal: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        memo: z.string().max(5000).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        out_of_band_amount: z.int().exactOptional(),
        reason: z
          .enum(['duplicate', 'fraudulent', 'order_change', 'product_unsatisfactory'])
          .exactOptional(),
        refund: z.string().exactOptional(),
        refund_amount: z.int().exactOptional(),
        shipping_cost: z
          .object({ shipping_rate: z.string().max(5000).exactOptional() })
          .exactOptional(),
      }),
    )
    .output(CreditNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditNotesPreviewLines: t.procedure
    .input(
      z.object({
        amount: z.int().exactOptional(),
        credit_amount: z.int().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        invoice: z.string().max(5000),
        limit: z.int().exactOptional(),
        lines: z
          .array(
            z.object({
              amount: z.int().exactOptional(),
              description: z.string().max(5000).exactOptional(),
              invoice_line_item: z.string().max(5000).exactOptional(),
              quantity: z.int().exactOptional(),
              tax_rates: z.union([z.array(z.string().max(5000)), z.literal('')]).exactOptional(),
              type: z.enum(['custom_line_item', 'invoice_line_item']),
              unit_amount: z.int().exactOptional(),
              unit_amount_decimal: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        memo: z.string().max(5000).exactOptional(),
        metadata: z.record(z.string(), z.string()).exactOptional(),
        out_of_band_amount: z.int().exactOptional(),
        reason: z
          .enum(['duplicate', 'fraudulent', 'order_change', 'product_unsatisfactory'])
          .exactOptional(),
        refund: z.string().exactOptional(),
        refund_amount: z.int().exactOptional(),
        shipping_cost: z
          .object({ shipping_rate: z.string().max(5000).exactOptional() })
          .exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(CreditNoteLineItemSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditNotesCreditNoteLines: t.procedure
    .input(
      z.object({
        credit_note: z.string().max(5000),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(CreditNoteLineItemSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditNotesId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(CreditNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditNotesId: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(CreditNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditNotesIdVoid: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(CreditNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Customers: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        email: z.string().max(512).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        test_clock: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(CustomerSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/customers/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Customers: t.procedure.output(CustomerSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CustomersSearch: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        page: z.string().max(5000).exactOptional(),
        query: z.string().max(5000),
      }),
    )
    .output(
      z
        .object({
          data: z.array(CustomerSchema),
          has_more: z.boolean(),
          next_page: z.string().max(5000).nullable().exactOptional(),
          object: z
            .literal('search_result')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value.",
            }),
          total_count: z
            .int()
            .meta({
              description:
                'The total number of objects that match the query, only accurate up to 10,000.',
            })
            .exactOptional(),
          url: z.string().max(5000),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomer: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(z.union([CustomerSchema, DeletedCustomerSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomer: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(CustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomer: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(DeletedCustomerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerBalanceTransactions: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(CustomerBalanceTransactionSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBalanceTransactions: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(CustomerBalanceTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerBalanceTransactionsTransaction: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        transaction: z.string(),
      }),
    )
    .output(CustomerBalanceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBalanceTransactionsTransaction: t.procedure
    .input(z.object({ customer: z.string().max(5000), transaction: z.string().max(5000) }))
    .output(CustomerBalanceTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerBankAccounts: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(BankAccountSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBankAccounts: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(PaymentSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerBankAccountsId: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        id: z.string().max(5000),
      }),
    )
    .output(BankAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBankAccountsId: t.procedure
    .input(z.object({ customer: z.string().max(5000), id: z.string().max(5000) }))
    .output(z.union([CardSchema, BankAccountSchema, SourceSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerBankAccountsId: t.procedure
    .input(z.object({ customer: z.string().max(5000), id: z.string() }))
    .output(z.union([PaymentSourceSchema, DeletedPaymentSourceSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerBankAccountsIdVerify: t.procedure
    .input(z.object({ customer: z.string().max(5000), id: z.string().max(5000) }))
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCards: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(CardSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerCards: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(PaymentSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCardsId: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        id: z.string().max(5000),
      }),
    )
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerCardsId: t.procedure
    .input(z.object({ customer: z.string().max(5000), id: z.string().max(5000) }))
    .output(z.union([CardSchema, BankAccountSchema, SourceSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerCardsId: t.procedure
    .input(z.object({ customer: z.string().max(5000), id: z.string() }))
    .output(z.union([PaymentSourceSchema, DeletedPaymentSourceSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCashBalance: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(CashBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerCashBalance: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(CashBalanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCashBalanceTransactions: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(CustomerCashBalanceTransactionSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({
          description:
            'Customers with certain payments enabled have a cash balance, representing funds that were paid\nby the customer to a merchant, but have not yet been allocated to a payment. Cash Balance Transactions\nrepresent when funds are moved into or out of this balance. This includes funding by the customer, allocation\nto payments, and refunds to the customer.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerCashBalanceTransactionsTransaction: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        transaction: z.string(),
      }),
    )
    .output(CustomerCashBalanceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerDiscount: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(DiscountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerDiscount: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(DeletedDiscountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerFundingInstructions: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(FundingInstructionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerPaymentMethods: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        type: z
          .enum([
            'acss_debit',
            'affirm',
            'afterpay_clearpay',
            'alipay',
            'au_becs_debit',
            'bacs_debit',
            'bancontact',
            'blik',
            'boleto',
            'card',
            'customer_balance',
            'eps',
            'fpx',
            'giropay',
            'grabpay',
            'ideal',
            'klarna',
            'konbini',
            'link',
            'oxxo',
            'p24',
            'paynow',
            'pix',
            'promptpay',
            'sepa_debit',
            'sofort',
            'us_bank_account',
            'wechat_pay',
          ])
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PaymentMethodSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerPaymentMethodsPaymentMethod: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        payment_method: z.string().max(5000),
      }),
    )
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSources: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        object: z.string().max(5000).exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(z.union([BankAccountSchema, CardSchema, SourceSchema]))
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSources: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(PaymentSourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSourcesId: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        id: z.string().max(500),
      }),
    )
    .output(PaymentSourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSourcesId: t.procedure
    .input(z.object({ customer: z.string().max(5000), id: z.string().max(5000) }))
    .output(z.union([CardSchema, BankAccountSchema, SourceSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerSourcesId: t.procedure
    .input(z.object({ customer: z.string().max(5000), id: z.string() }))
    .output(z.union([PaymentSourceSchema, DeletedPaymentSourceSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSourcesIdVerify: t.procedure
    .input(z.object({ customer: z.string().max(5000), id: z.string().max(5000) }))
    .output(BankAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSubscriptions: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(SubscriptionSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSubscriptions: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSubscriptionsSubscriptionExposedId: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        subscription_exposed_id: z.string().max(5000),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerSubscriptionsSubscriptionExposedId: t.procedure
    .input(
      z.object({ customer: z.string().max(5000), subscription_exposed_id: z.string().max(5000) }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerSubscriptionsSubscriptionExposedId: t.procedure
    .input(
      z.object({ customer: z.string().max(5000), subscription_exposed_id: z.string().max(5000) }),
    )
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerSubscriptionsSubscriptionExposedIdDiscount: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        subscription_exposed_id: z.string().max(5000),
      }),
    )
    .output(DiscountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerSubscriptionsSubscriptionExposedIdDiscount: t.procedure
    .input(
      z.object({ customer: z.string().max(5000), subscription_exposed_id: z.string().max(5000) }),
    )
    .output(DeletedDiscountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerTaxIds: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TaxIdSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomersCustomerTaxIds: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(TaxIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomersCustomerTaxIdsId: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
        id: z.string(),
      }),
    )
    .output(TaxIdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CustomersCustomerTaxIdsId: t.procedure
    .input(z.object({ customer: z.string().max(5000), id: z.string() }))
    .output(DeletedTaxIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Disputes: t.procedure
    .input(
      z.object({
        charge: z.string().max(5000).exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        payment_intent: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(DisputeSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/disputes/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DisputesDispute: t.procedure
    .input(
      z.object({
        dispute: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(DisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DisputesDispute: t.procedure
    .input(z.object({ dispute: z.string().max(5000) }))
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DisputesDisputeClose: t.procedure
    .input(z.object({ dispute: z.string().max(5000) }))
    .output(DisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EphemeralKeys: t.procedure.output(EphemeralKeySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1EphemeralKeysKey: t.procedure
    .input(z.object({ key: z.string().max(5000) }))
    .output(EphemeralKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Events: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        delivery_success: z.boolean().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        type: z.string().max(5000).exactOptional(),
        types: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(EventSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/events/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventsId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExchangeRates: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ExchangeRateSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/exchange_rates/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ExchangeRatesRateId: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        rate_id: z.string().max(5000),
      }),
    )
    .output(ExchangeRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FileLinks: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        expired: z.boolean().exactOptional(),
        file: z.string().max(5000).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(FileLinkSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/file_links/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FileLinks: t.procedure.output(FileLinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1FileLinksLink: t.procedure
    .input(z.object({ expand: z.array(z.string().max(5000)).exactOptional(), link: z.string() }))
    .output(FileLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FileLinksLink: t.procedure
    .input(z.object({ link: z.string() }))
    .output(FileLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Files: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        purpose: z
          .enum([
            'account_requirement',
            'additional_verification',
            'business_icon',
            'business_logo',
            'customer_signature',
            'dispute_evidence',
            'document_provider_identity_document',
            'finance_report_run',
            'identity_document',
            'identity_document_downloadable',
            'pci_document',
            'selfie',
            'sigma_scheduled_query',
            'tax_document_user_upload',
            'terminal_reader_splashscreen',
          ])
          .exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(FileSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/files/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Files: t.procedure.output(FileSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1FilesFile: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        file: z.string().max(5000),
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinancialConnectionsAccounts: t.procedure
    .input(
      z.object({
        account_holder: z
          .object({
            account: z.string().max(5000).exactOptional(),
            customer: z.string().max(5000).exactOptional(),
          })
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        session: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(FinancialConnectionsAccountSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/financial_connections\/accounts/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinancialConnectionsAccountsAccount: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(FinancialConnectionsAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FinancialConnectionsAccountsAccountDisconnect: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(FinancialConnectionsAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinancialConnectionsAccountsAccountOwners: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        ownership: z.string().max(5000),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(FinancialConnectionsAccountOwnerSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FinancialConnectionsAccountsAccountRefresh: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(FinancialConnectionsAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FinancialConnectionsSessions: t.procedure
    .output(FinancialConnectionsSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FinancialConnectionsSessionsSession: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        session: z.string().max(5000),
      }),
    )
    .output(FinancialConnectionsSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdentityVerificationReports: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        type: z.enum(['document', 'id_number']).exactOptional(),
        verification_session: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(IdentityVerificationReportSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/identity\/verification_reports/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdentityVerificationReportsReport: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        report: z.string().max(5000),
      }),
    )
    .output(IdentityVerificationReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdentityVerificationSessions: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['canceled', 'processing', 'requires_input', 'verified']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(IdentityVerificationSessionSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/identity\/verification_sessions/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdentityVerificationSessions: t.procedure
    .output(IdentityVerificationSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IdentityVerificationSessionsSession: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        session: z.string().max(5000),
      }),
    )
    .output(IdentityVerificationSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdentityVerificationSessionsSession: t.procedure
    .input(z.object({ session: z.string().max(5000) }))
    .output(IdentityVerificationSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdentityVerificationSessionsSessionCancel: t.procedure
    .input(z.object({ session: z.string().max(5000) }))
    .output(IdentityVerificationSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IdentityVerificationSessionsSessionRedact: t.procedure
    .input(z.object({ session: z.string().max(5000) }))
    .output(IdentityVerificationSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invoiceitems: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        invoice: z.string().max(5000).exactOptional(),
        limit: z.int().exactOptional(),
        pending: z.boolean().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(InvoiceitemSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/invoiceitems/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invoiceitems: t.procedure.output(InvoiceitemSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InvoiceitemsInvoiceitem: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        invoiceitem: z.string().max(5000),
      }),
    )
    .output(InvoiceitemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoiceitemsInvoiceitem: t.procedure
    .input(z.object({ invoiceitem: z.string().max(5000) }))
    .output(InvoiceitemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InvoiceitemsInvoiceitem: t.procedure
    .input(z.object({ invoiceitem: z.string().max(5000) }))
    .output(DeletedInvoiceitemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invoices: t.procedure
    .input(
      z.object({
        collection_method: z.enum(['charge_automatically', 'send_invoice']).exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        due_date: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['draft', 'open', 'paid', 'uncollectible', 'void']).exactOptional(),
        subscription: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(InvoiceSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/invoices/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invoices: t.procedure.output(InvoiceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1InvoicesSearch: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        page: z.string().max(5000).exactOptional(),
        query: z.string().max(5000),
      }),
    )
    .output(
      z
        .object({
          data: z.array(InvoiceSchema),
          has_more: z.boolean(),
          next_page: z.string().max(5000).nullable().exactOptional(),
          object: z
            .literal('search_result')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value.",
            }),
          total_count: z
            .int()
            .meta({
              description:
                'The total number of objects that match the query, only accurate up to 10,000.',
            })
            .exactOptional(),
          url: z.string().max(5000),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesUpcoming: t.procedure
    .input(
      z.object({
        automatic_tax: z.object({ enabled: z.boolean() }).exactOptional(),
        coupon: z.string().max(5000).exactOptional(),
        currency: z.string().exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        customer_details: z
          .object({
            address: z
              .union([
                z.object({
                  city: z.string().max(5000).exactOptional(),
                  country: z.string().max(5000).exactOptional(),
                  line1: z.string().max(5000).exactOptional(),
                  line2: z.string().max(5000).exactOptional(),
                  postal_code: z.string().max(5000).exactOptional(),
                  state: z.string().max(5000).exactOptional(),
                }),
                z.literal(''),
              ])
              .exactOptional(),
            shipping: z
              .union([
                z.object({
                  address: z.object({
                    city: z.string().max(5000).exactOptional(),
                    country: z.string().max(5000).exactOptional(),
                    line1: z.string().max(5000).exactOptional(),
                    line2: z.string().max(5000).exactOptional(),
                    postal_code: z.string().max(5000).exactOptional(),
                    state: z.string().max(5000).exactOptional(),
                  }),
                  name: z.string().max(5000),
                  phone: z.string().max(5000).exactOptional(),
                }),
                z.literal(''),
              ])
              .exactOptional(),
            tax: z
              .object({ ip_address: z.union([z.string(), z.literal('')]).exactOptional() })
              .exactOptional(),
            tax_exempt: z.enum(['', 'exempt', 'none', 'reverse']).exactOptional(),
            tax_ids: z
              .array(
                z.object({
                  type: z.enum([
                    'ae_trn',
                    'au_abn',
                    'au_arn',
                    'bg_uic',
                    'br_cnpj',
                    'br_cpf',
                    'ca_bn',
                    'ca_gst_hst',
                    'ca_pst_bc',
                    'ca_pst_mb',
                    'ca_pst_sk',
                    'ca_qst',
                    'ch_vat',
                    'cl_tin',
                    'eg_tin',
                    'es_cif',
                    'eu_oss_vat',
                    'eu_vat',
                    'gb_vat',
                    'ge_vat',
                    'hk_br',
                    'hu_tin',
                    'id_npwp',
                    'il_vat',
                    'in_gst',
                    'is_vat',
                    'jp_cn',
                    'jp_rn',
                    'jp_trn',
                    'ke_pin',
                    'kr_brn',
                    'li_uid',
                    'mx_rfc',
                    'my_frp',
                    'my_itn',
                    'my_sst',
                    'no_vat',
                    'nz_gst',
                    'ph_tin',
                    'ru_inn',
                    'ru_kpp',
                    'sa_vat',
                    'sg_gst',
                    'sg_uen',
                    'si_tin',
                    'th_vat',
                    'tr_tin',
                    'tw_vat',
                    'ua_vat',
                    'us_ein',
                    'za_vat',
                  ]),
                  value: z.string(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        discounts: z
          .union([
            z.array(
              z.object({
                coupon: z.string().max(5000).exactOptional(),
                discount: z.string().max(5000).exactOptional(),
              }),
            ),
            z.literal(''),
          ])
          .exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        invoice_items: z
          .array(
            z.object({
              amount: z.int().exactOptional(),
              currency: z.string().exactOptional(),
              description: z.string().max(5000).exactOptional(),
              discountable: z.boolean().exactOptional(),
              discounts: z
                .union([
                  z.array(
                    z.object({
                      coupon: z.string().max(5000).exactOptional(),
                      discount: z.string().max(5000).exactOptional(),
                    }),
                  ),
                  z.literal(''),
                ])
                .exactOptional(),
              invoiceitem: z.string().max(5000).exactOptional(),
              metadata: z.union([z.record(z.string(), z.string()), z.literal('')]).exactOptional(),
              period: z.object({ end: z.int(), start: z.int() }).exactOptional(),
              price: z.string().max(5000).exactOptional(),
              price_data: z
                .object({
                  currency: z.string(),
                  product: z.string().max(5000),
                  tax_behavior: z.enum(['exclusive', 'inclusive', 'unspecified']).exactOptional(),
                  unit_amount: z.int().exactOptional(),
                  unit_amount_decimal: z.string().exactOptional(),
                })
                .exactOptional(),
              quantity: z.int().exactOptional(),
              tax_behavior: z.enum(['exclusive', 'inclusive', 'unspecified']).exactOptional(),
              tax_code: z.union([z.string(), z.literal('')]).exactOptional(),
              tax_rates: z.union([z.array(z.string().max(5000)), z.literal('')]).exactOptional(),
              unit_amount: z.int().exactOptional(),
              unit_amount_decimal: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        schedule: z.string().max(5000).exactOptional(),
        subscription: z.string().max(5000).exactOptional(),
        subscription_billing_cycle_anchor: z
          .union([z.enum(['now', 'unchanged']), z.int()])
          .exactOptional(),
        subscription_cancel_at: z.union([z.int(), z.literal('')]).exactOptional(),
        subscription_cancel_at_period_end: z.boolean().exactOptional(),
        subscription_cancel_now: z.boolean().exactOptional(),
        subscription_default_tax_rates: z
          .union([z.array(z.string().max(5000)), z.literal('')])
          .exactOptional(),
        subscription_items: z
          .array(
            z.object({
              billing_thresholds: z
                .union([z.object({ usage_gte: z.int() }), z.literal('')])
                .exactOptional(),
              clear_usage: z.boolean().exactOptional(),
              deleted: z.boolean().exactOptional(),
              id: z.string().max(5000).exactOptional(),
              metadata: z.union([z.record(z.string(), z.string()), z.literal('')]).exactOptional(),
              price: z.string().max(5000).exactOptional(),
              price_data: z
                .object({
                  currency: z.string(),
                  product: z.string().max(5000),
                  recurring: z.object({
                    interval: z.enum(['day', 'month', 'week', 'year']),
                    interval_count: z.int().exactOptional(),
                  }),
                  tax_behavior: z.enum(['exclusive', 'inclusive', 'unspecified']).exactOptional(),
                  unit_amount: z.int().exactOptional(),
                  unit_amount_decimal: z.string().exactOptional(),
                })
                .exactOptional(),
              quantity: z.int().exactOptional(),
              tax_rates: z.union([z.array(z.string().max(5000)), z.literal('')]).exactOptional(),
            }),
          )
          .exactOptional(),
        subscription_proration_behavior: z
          .enum(['always_invoice', 'create_prorations', 'none'])
          .exactOptional(),
        subscription_proration_date: z.int().exactOptional(),
        subscription_resume_at: z.literal('now').exactOptional(),
        subscription_start_date: z.int().exactOptional(),
        subscription_trial_end: z.union([z.literal('now'), z.int()]).exactOptional(),
        subscription_trial_from_plan: z.boolean().exactOptional(),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesUpcomingLines: t.procedure
    .input(
      z.object({
        automatic_tax: z.object({ enabled: z.boolean() }).exactOptional(),
        coupon: z.string().max(5000).exactOptional(),
        currency: z.string().exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        customer_details: z
          .object({
            address: z
              .union([
                z.object({
                  city: z.string().max(5000).exactOptional(),
                  country: z.string().max(5000).exactOptional(),
                  line1: z.string().max(5000).exactOptional(),
                  line2: z.string().max(5000).exactOptional(),
                  postal_code: z.string().max(5000).exactOptional(),
                  state: z.string().max(5000).exactOptional(),
                }),
                z.literal(''),
              ])
              .exactOptional(),
            shipping: z
              .union([
                z.object({
                  address: z.object({
                    city: z.string().max(5000).exactOptional(),
                    country: z.string().max(5000).exactOptional(),
                    line1: z.string().max(5000).exactOptional(),
                    line2: z.string().max(5000).exactOptional(),
                    postal_code: z.string().max(5000).exactOptional(),
                    state: z.string().max(5000).exactOptional(),
                  }),
                  name: z.string().max(5000),
                  phone: z.string().max(5000).exactOptional(),
                }),
                z.literal(''),
              ])
              .exactOptional(),
            tax: z
              .object({ ip_address: z.union([z.string(), z.literal('')]).exactOptional() })
              .exactOptional(),
            tax_exempt: z.enum(['', 'exempt', 'none', 'reverse']).exactOptional(),
            tax_ids: z
              .array(
                z.object({
                  type: z.enum([
                    'ae_trn',
                    'au_abn',
                    'au_arn',
                    'bg_uic',
                    'br_cnpj',
                    'br_cpf',
                    'ca_bn',
                    'ca_gst_hst',
                    'ca_pst_bc',
                    'ca_pst_mb',
                    'ca_pst_sk',
                    'ca_qst',
                    'ch_vat',
                    'cl_tin',
                    'eg_tin',
                    'es_cif',
                    'eu_oss_vat',
                    'eu_vat',
                    'gb_vat',
                    'ge_vat',
                    'hk_br',
                    'hu_tin',
                    'id_npwp',
                    'il_vat',
                    'in_gst',
                    'is_vat',
                    'jp_cn',
                    'jp_rn',
                    'jp_trn',
                    'ke_pin',
                    'kr_brn',
                    'li_uid',
                    'mx_rfc',
                    'my_frp',
                    'my_itn',
                    'my_sst',
                    'no_vat',
                    'nz_gst',
                    'ph_tin',
                    'ru_inn',
                    'ru_kpp',
                    'sa_vat',
                    'sg_gst',
                    'sg_uen',
                    'si_tin',
                    'th_vat',
                    'tr_tin',
                    'tw_vat',
                    'ua_vat',
                    'us_ein',
                    'za_vat',
                  ]),
                  value: z.string(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        discounts: z
          .union([
            z.array(
              z.object({
                coupon: z.string().max(5000).exactOptional(),
                discount: z.string().max(5000).exactOptional(),
              }),
            ),
            z.literal(''),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        invoice_items: z
          .array(
            z.object({
              amount: z.int().exactOptional(),
              currency: z.string().exactOptional(),
              description: z.string().max(5000).exactOptional(),
              discountable: z.boolean().exactOptional(),
              discounts: z
                .union([
                  z.array(
                    z.object({
                      coupon: z.string().max(5000).exactOptional(),
                      discount: z.string().max(5000).exactOptional(),
                    }),
                  ),
                  z.literal(''),
                ])
                .exactOptional(),
              invoiceitem: z.string().max(5000).exactOptional(),
              metadata: z.union([z.record(z.string(), z.string()), z.literal('')]).exactOptional(),
              period: z.object({ end: z.int(), start: z.int() }).exactOptional(),
              price: z.string().max(5000).exactOptional(),
              price_data: z
                .object({
                  currency: z.string(),
                  product: z.string().max(5000),
                  tax_behavior: z.enum(['exclusive', 'inclusive', 'unspecified']).exactOptional(),
                  unit_amount: z.int().exactOptional(),
                  unit_amount_decimal: z.string().exactOptional(),
                })
                .exactOptional(),
              quantity: z.int().exactOptional(),
              tax_behavior: z.enum(['exclusive', 'inclusive', 'unspecified']).exactOptional(),
              tax_code: z.union([z.string(), z.literal('')]).exactOptional(),
              tax_rates: z.union([z.array(z.string().max(5000)), z.literal('')]).exactOptional(),
              unit_amount: z.int().exactOptional(),
              unit_amount_decimal: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        limit: z.int().exactOptional(),
        schedule: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        subscription: z.string().max(5000).exactOptional(),
        subscription_billing_cycle_anchor: z
          .union([z.enum(['now', 'unchanged']), z.int()])
          .exactOptional(),
        subscription_cancel_at: z.union([z.int(), z.literal('')]).exactOptional(),
        subscription_cancel_at_period_end: z.boolean().exactOptional(),
        subscription_cancel_now: z.boolean().exactOptional(),
        subscription_default_tax_rates: z
          .union([z.array(z.string().max(5000)), z.literal('')])
          .exactOptional(),
        subscription_items: z
          .array(
            z.object({
              billing_thresholds: z
                .union([z.object({ usage_gte: z.int() }), z.literal('')])
                .exactOptional(),
              clear_usage: z.boolean().exactOptional(),
              deleted: z.boolean().exactOptional(),
              id: z.string().max(5000).exactOptional(),
              metadata: z.union([z.record(z.string(), z.string()), z.literal('')]).exactOptional(),
              price: z.string().max(5000).exactOptional(),
              price_data: z
                .object({
                  currency: z.string(),
                  product: z.string().max(5000),
                  recurring: z.object({
                    interval: z.enum(['day', 'month', 'week', 'year']),
                    interval_count: z.int().exactOptional(),
                  }),
                  tax_behavior: z.enum(['exclusive', 'inclusive', 'unspecified']).exactOptional(),
                  unit_amount: z.int().exactOptional(),
                  unit_amount_decimal: z.string().exactOptional(),
                })
                .exactOptional(),
              quantity: z.int().exactOptional(),
              tax_rates: z.union([z.array(z.string().max(5000)), z.literal('')]).exactOptional(),
            }),
          )
          .exactOptional(),
        subscription_proration_behavior: z
          .enum(['always_invoice', 'create_prorations', 'none'])
          .exactOptional(),
        subscription_proration_date: z.int().exactOptional(),
        subscription_resume_at: z.literal('now').exactOptional(),
        subscription_start_date: z.int().exactOptional(),
        subscription_trial_end: z.union([z.literal('now'), z.int()]).exactOptional(),
        subscription_trial_from_plan: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(LineItemSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoice: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        invoice: z.string().max(5000),
      }),
    )
    .output(InvoiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoice: t.procedure
    .input(z.object({ invoice: z.string().max(5000) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InvoicesInvoice: t.procedure
    .input(z.object({ invoice: z.string().max(5000) }))
    .output(DeletedInvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceFinalize: t.procedure
    .input(z.object({ invoice: z.string().max(5000) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceLines: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        invoice: z.string().max(5000),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(LineItemSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceMarkUncollectible: t.procedure
    .input(z.object({ invoice: z.string().max(5000) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoicePay: t.procedure
    .input(z.object({ invoice: z.string().max(5000) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceSend: t.procedure
    .input(z.object({ invoice: z.string().max(5000) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceVoid: t.procedure
    .input(z.object({ invoice: z.string().max(5000) }))
    .output(InvoiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingAuthorizations: t.procedure
    .input(
      z.object({
        card: z.string().max(5000).exactOptional(),
        cardholder: z.string().max(5000).exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['closed', 'pending', 'reversed']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(IssuingAuthorizationSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/issuing\/authorizations/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingAuthorizationsAuthorization: t.procedure
    .input(
      z.object({
        authorization: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(IssuingAuthorizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingAuthorizationsAuthorization: t.procedure
    .input(z.object({ authorization: z.string().max(5000) }))
    .output(IssuingAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingAuthorizationsAuthorizationApprove: t.procedure
    .input(z.object({ authorization: z.string().max(5000) }))
    .output(IssuingAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingAuthorizationsAuthorizationDecline: t.procedure
    .input(z.object({ authorization: z.string().max(5000) }))
    .output(IssuingAuthorizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingCardholders: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        email: z.string().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        phone_number: z.string().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['active', 'blocked', 'inactive']).exactOptional(),
        type: z.enum(['company', 'individual']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(IssuingCardholderSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/issuing\/cardholders/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingCardholders: t.procedure.output(IssuingCardholderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1IssuingCardholdersCardholder: t.procedure
    .input(
      z.object({
        cardholder: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(IssuingCardholderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingCardholdersCardholder: t.procedure
    .input(z.object({ cardholder: z.string().max(5000) }))
    .output(IssuingCardholderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingCards: t.procedure
    .input(
      z.object({
        cardholder: z.string().max(5000).exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        exp_month: z.int().exactOptional(),
        exp_year: z.int().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        last4: z.string().max(5000).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['active', 'canceled', 'inactive']).exactOptional(),
        type: z.enum(['physical', 'virtual']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(IssuingCardSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/issuing\/cards/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingCards: t.procedure.output(IssuingCardSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1IssuingCardsCard: t.procedure
    .input(
      z.object({
        card: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(IssuingCardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingCardsCard: t.procedure
    .input(z.object({ card: z.string().max(5000) }))
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingDisputes: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['expired', 'lost', 'submitted', 'unsubmitted', 'won']).exactOptional(),
        transaction: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(IssuingDisputeSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/issuing\/disputes/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingDisputes: t.procedure.output(IssuingDisputeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1IssuingDisputesDispute: t.procedure
    .input(
      z.object({
        dispute: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(IssuingDisputeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingDisputesDispute: t.procedure
    .input(z.object({ dispute: z.string().max(5000) }))
    .output(IssuingDisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingDisputesDisputeSubmit: t.procedure
    .input(z.object({ dispute: z.string().max(5000) }))
    .output(IssuingDisputeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingSettlements: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(IssuingSettlementSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/issuing\/settlements/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingSettlementsSettlement: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        settlement: z.string().max(5000),
      }),
    )
    .output(IssuingSettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingSettlementsSettlement: t.procedure
    .input(z.object({ settlement: z.string().max(5000) }))
    .output(IssuingSettlementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingTransactions: t.procedure
    .input(
      z.object({
        card: z.string().max(5000).exactOptional(),
        cardholder: z.string().max(5000).exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        type: z.enum(['capture', 'refund']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(IssuingTransactionSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/issuing\/transactions/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1IssuingTransactionsTransaction: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        transaction: z.string().max(5000),
      }),
    )
    .output(IssuingTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1IssuingTransactionsTransaction: t.procedure
    .input(z.object({ transaction: z.string().max(5000) }))
    .output(IssuingTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LinkAccountSessions: t.procedure.output(FinancialConnectionsSessionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1LinkAccountSessionsSession: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        session: z.string().max(5000),
      }),
    )
    .output(FinancialConnectionsSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkedAccounts: t.procedure
    .input(
      z.object({
        account_holder: z
          .object({
            account: z.string().max(5000).exactOptional(),
            customer: z.string().max(5000).exactOptional(),
          })
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        session: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(FinancialConnectionsAccountSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/financial_connections\/accounts/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkedAccountsAccount: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(FinancialConnectionsAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LinkedAccountsAccountDisconnect: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(FinancialConnectionsAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LinkedAccountsAccountOwners: t.procedure
    .input(
      z.object({
        account: z.string().max(5000),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        ownership: z.string().max(5000),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(FinancialConnectionsAccountOwnerSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LinkedAccountsAccountRefresh: t.procedure
    .input(z.object({ account: z.string().max(5000) }))
    .output(FinancialConnectionsAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MandatesMandate: t.procedure
    .input(z.object({ expand: z.array(z.string().max(5000)).exactOptional(), mandate: z.string() }))
    .output(MandateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentIntents: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PaymentIntentSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/payment_intents/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntents: t.procedure.output(PaymentIntentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentIntentsSearch: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        page: z.string().max(5000).exactOptional(),
        query: z.string().max(5000),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PaymentIntentSchema),
          has_more: z.boolean(),
          next_page: z.string().max(5000).nullable().exactOptional(),
          object: z
            .literal('search_result')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value.",
            }),
          total_count: z
            .int()
            .meta({
              description:
                'The total number of objects that match the query, only accurate up to 10,000.',
            })
            .exactOptional(),
          url: z.string().max(5000),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentIntentsIntent: t.procedure
    .input(
      z.object({
        client_secret: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        intent: z.string().max(5000),
      }),
    )
    .output(PaymentIntentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntent: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentApplyCustomerBalance: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentCancel: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentCapture: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentConfirm: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentIncrementAuthorization: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentIntentsIntentVerifyMicrodeposits: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(PaymentIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentLinks: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PaymentLinkSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/payment_links/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentLinks: t.procedure.output(PaymentLinkSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentLinksPaymentLink: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        payment_link: z.string().max(5000),
      }),
    )
    .output(PaymentLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentLinksPaymentLink: t.procedure
    .input(z.object({ payment_link: z.string().max(5000) }))
    .output(PaymentLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentLinksPaymentLinkLineItems: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        payment_link: z.string().max(5000),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ItemSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentMethods: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        type: z
          .enum([
            'acss_debit',
            'affirm',
            'afterpay_clearpay',
            'alipay',
            'au_becs_debit',
            'bacs_debit',
            'bancontact',
            'blik',
            'boleto',
            'card',
            'customer_balance',
            'eps',
            'fpx',
            'giropay',
            'grabpay',
            'ideal',
            'klarna',
            'konbini',
            'link',
            'oxxo',
            'p24',
            'paynow',
            'pix',
            'promptpay',
            'sepa_debit',
            'sofort',
            'us_bank_account',
            'wechat_pay',
          ])
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PaymentMethodSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/payment_methods/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethods: t.procedure.output(PaymentMethodSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentMethodsPaymentMethod: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        payment_method: z.string().max(5000),
      }),
    )
    .output(PaymentMethodSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethod: t.procedure
    .input(z.object({ payment_method: z.string().max(5000) }))
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodAttach: t.procedure
    .input(z.object({ payment_method: z.string().max(5000) }))
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodDetach: t.procedure
    .input(z.object({ payment_method: z.string().max(5000) }))
    .output(PaymentMethodSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payouts: t.procedure
    .input(
      z.object({
        arrival_date: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        destination: z.string().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PayoutSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/payouts/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Payouts: t.procedure.output(PayoutSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PayoutsPayout: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        payout: z.string().max(5000),
      }),
    )
    .output(PayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutsPayout: t.procedure
    .input(z.object({ payout: z.string().max(5000) }))
    .output(PayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutsPayoutCancel: t.procedure
    .input(z.object({ payout: z.string().max(5000) }))
    .output(PayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PayoutsPayoutReverse: t.procedure
    .input(z.object({ payout: z.string().max(5000) }))
    .output(PayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Plans: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        product: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PlanSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/plans/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Plans: t.procedure.output(PlanSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PlansPlan: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        plan: z.string().max(5000),
      }),
    )
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlansPlan: t.procedure
    .input(z.object({ plan: z.string().max(5000) }))
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PlansPlan: t.procedure
    .input(z.object({ plan: z.string().max(5000) }))
    .output(DeletedPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Prices: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        currency: z.string().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        lookup_keys: z.array(z.string().max(5000)).exactOptional(),
        product: z.string().max(5000).exactOptional(),
        recurring: z
          .object({
            interval: z.enum(['day', 'month', 'week', 'year']).exactOptional(),
            usage_type: z.enum(['licensed', 'metered']).exactOptional(),
          })
          .exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        type: z.enum(['one_time', 'recurring']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PriceSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/prices/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Prices: t.procedure.output(PriceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PricesSearch: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        page: z.string().max(5000).exactOptional(),
        query: z.string().max(5000),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PriceSchema),
          has_more: z.boolean(),
          next_page: z.string().max(5000).nullable().exactOptional(),
          object: z
            .literal('search_result')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value.",
            }),
          total_count: z
            .int()
            .meta({
              description:
                'The total number of objects that match the query, only accurate up to 10,000.',
            })
            .exactOptional(),
          url: z.string().max(5000),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PricesPrice: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        price: z.string().max(5000),
      }),
    )
    .output(PriceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PricesPrice: t.procedure
    .input(z.object({ price: z.string().max(5000) }))
    .output(PriceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Products: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        ids: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        shippable: z.boolean().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        url: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ProductSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/products/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Products: t.procedure.output(ProductSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProductsSearch: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        page: z.string().max(5000).exactOptional(),
        query: z.string().max(5000),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ProductSchema),
          has_more: z.boolean(),
          next_page: z.string().max(5000).nullable().exactOptional(),
          object: z
            .literal('search_result')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value.",
            }),
          total_count: z
            .int()
            .meta({
              description:
                'The total number of objects that match the query, only accurate up to 10,000.',
            })
            .exactOptional(),
          url: z.string().max(5000),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProductsId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProductsId: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProductsId: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(DeletedProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PromotionCodes: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        code: z.string().max(5000).exactOptional(),
        coupon: z.string().max(5000).exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(PromotionCodeSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/promotion_codes/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromotionCodes: t.procedure.output(PromotionCodeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PromotionCodesPromotionCode: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        promotion_code: z.string().max(5000),
      }),
    )
    .output(PromotionCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PromotionCodesPromotionCode: t.procedure
    .input(z.object({ promotion_code: z.string().max(5000) }))
    .output(PromotionCodeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Quotes: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['accepted', 'canceled', 'draft', 'open']).exactOptional(),
        test_clock: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(QuoteSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/quotes/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Quotes: t.procedure.output(QuoteSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1QuotesQuote: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        quote: z.string().max(5000),
      }),
    )
    .output(QuoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesQuote: t.procedure
    .input(z.object({ quote: z.string().max(5000) }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesQuoteAccept: t.procedure
    .input(z.object({ quote: z.string().max(5000) }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesQuoteCancel: t.procedure
    .input(z.object({ quote: z.string().max(5000) }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuotesQuoteComputedUpfrontLineItems: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        quote: z.string().max(5000),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ItemSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesQuoteFinalize: t.procedure
    .input(z.object({ quote: z.string().max(5000) }))
    .output(QuoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuotesQuoteLineItems: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        quote: z.string().max(5000),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ItemSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1QuotesQuotePdf: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        quote: z.string().max(5000),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RadarEarlyFraudWarnings: t.procedure
    .input(
      z.object({
        charge: z.string().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        payment_intent: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(RadarEarlyFraudWarningSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/radar\/early_fraud_warnings/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RadarEarlyFraudWarningsEarlyFraudWarning: t.procedure
    .input(
      z.object({
        early_fraud_warning: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(RadarEarlyFraudWarningSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RadarValueListItems: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        value: z.string().max(800).exactOptional(),
        value_list: z.string().max(5000),
      }),
    )
    .output(
      z
        .object({
          data: z.array(RadarValueListItemSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/radar\/value_list_items/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RadarValueListItems: t.procedure.output(RadarValueListItemSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RadarValueListItemsItem: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        item: z.string().max(5000),
      }),
    )
    .output(RadarValueListItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RadarValueListItemsItem: t.procedure
    .input(z.object({ item: z.string().max(5000) }))
    .output(DeletedRadarValueListItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RadarValueLists: t.procedure
    .input(
      z.object({
        alias: z.string().max(100).exactOptional(),
        contains: z.string().max(800).exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(RadarValueListSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/radar\/value_lists/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RadarValueLists: t.procedure.output(RadarValueListSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RadarValueListsValueList: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        value_list: z.string().max(5000),
      }),
    )
    .output(RadarValueListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RadarValueListsValueList: t.procedure
    .input(z.object({ value_list: z.string().max(5000) }))
    .output(RadarValueListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RadarValueListsValueList: t.procedure
    .input(z.object({ value_list: z.string().max(5000) }))
    .output(DeletedRadarValueListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Refunds: t.procedure
    .input(
      z.object({
        charge: z.string().exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        payment_intent: z.string().max(5000).exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(RefundSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/refunds/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Refunds: t.procedure.output(RefundSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RefundsRefund: t.procedure
    .input(z.object({ expand: z.array(z.string().max(5000)).exactOptional(), refund: z.string() }))
    .output(RefundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RefundsRefund: t.procedure
    .input(z.object({ refund: z.string() }))
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RefundsRefundCancel: t.procedure
    .input(z.object({ refund: z.string() }))
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingReportRuns: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ReportingReportRunSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/reporting\/report_runs/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReportingReportRuns: t.procedure.output(ReportingReportRunSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ReportingReportRunsReportRun: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        report_run: z.string().max(5000),
      }),
    )
    .output(ReportingReportRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingReportTypes: t.procedure
    .input(z.object({ expand: z.array(z.string().max(5000)).exactOptional() }))
    .output(
      z
        .object({
          data: z.array(ReportingReportTypeSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReportingReportTypesReportType: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), report_type: z.string() }),
    )
    .output(ReportingReportTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Reviews: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ReviewSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ReviewsReview: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        review: z.string().max(5000),
      }),
    )
    .output(ReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ReviewsReviewApprove: t.procedure
    .input(z.object({ review: z.string().max(5000) }))
    .output(ReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SetupAttempts: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        setup_intent: z.string().max(5000),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(SetupAttemptSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/setup_attempts/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SetupIntents: t.procedure
    .input(
      z.object({
        attach_to_self: z.boolean().exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        payment_method: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(SetupIntentSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/setup_intents/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntents: t.procedure.output(SetupIntentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SetupIntentsIntent: t.procedure
    .input(
      z.object({
        client_secret: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        intent: z.string().max(5000),
      }),
    )
    .output(SetupIntentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntentsIntent: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(SetupIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntentsIntentCancel: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(SetupIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntentsIntentConfirm: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(SetupIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SetupIntentsIntentVerifyMicrodeposits: t.procedure
    .input(z.object({ intent: z.string().max(5000) }))
    .output(SetupIntentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShippingRates: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        currency: z.string().exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ShippingRateSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/shipping_rates/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShippingRates: t.procedure.output(ShippingRateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ShippingRatesShippingRateToken: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        shipping_rate_token: z.string().max(5000),
      }),
    )
    .output(ShippingRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShippingRatesShippingRateToken: t.procedure
    .input(z.object({ shipping_rate_token: z.string().max(5000) }))
    .output(ShippingRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigmaScheduledQueryRuns: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(ScheduledQueryRunSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/sigma\/scheduled_query_runs/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SigmaScheduledQueryRunsScheduledQueryRun: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        scheduled_query_run: z.string().max(5000),
      }),
    )
    .output(ScheduledQueryRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Sources: t.procedure.output(SourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SourcesSource: t.procedure
    .input(
      z.object({
        client_secret: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        source: z.string().max(5000),
      }),
    )
    .output(SourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSource: t.procedure
    .input(z.object({ source: z.string().max(5000) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceMandateNotificationsMandateNotification: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        mandate_notification: z.string().max(5000),
        source: z.string().max(5000),
      }),
    )
    .output(SourceMandateNotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceSourceTransactions: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        source: z.string().max(5000),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(SourceTransactionSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SourcesSourceSourceTransactionsSourceTransaction: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        source: z.string().max(5000),
        source_transaction: z.string().max(5000),
      }),
    )
    .output(SourceTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SourcesSourceVerify: t.procedure
    .input(z.object({ source: z.string().max(5000) }))
    .output(SourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionItems: t.procedure
    .input(
      z.object({
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        subscription: z.string().max(5000),
      }),
    )
    .output(
      z
        .object({
          data: z.array(SubscriptionItemSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/subscription_items/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionItems: t.procedure.output(SubscriptionItemSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionItemsItem: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        item: z.string().max(5000),
      }),
    )
    .output(SubscriptionItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionItemsItem: t.procedure
    .input(z.object({ item: z.string().max(5000) }))
    .output(SubscriptionItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionItemsItem: t.procedure
    .input(z.object({ item: z.string().max(5000) }))
    .output(DeletedSubscriptionItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionItemsSubscriptionItemUsageRecordSummaries: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        subscription_item: z.string(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(UsageRecordSummarySchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionItemsSubscriptionItemUsageRecords: t.procedure
    .input(z.object({ subscription_item: z.string() }))
    .output(UsageRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionSchedules: t.procedure
    .input(
      z.object({
        canceled_at: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        completed_at: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        released_at: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        scheduled: z.boolean().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(SubscriptionScheduleSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/subscription_schedules/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionSchedules: t.procedure.output(SubscriptionScheduleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionSchedulesSchedule: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        schedule: z.string().max(5000),
      }),
    )
    .output(SubscriptionScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionSchedulesSchedule: t.procedure
    .input(z.object({ schedule: z.string().max(5000) }))
    .output(SubscriptionScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionSchedulesScheduleCancel: t.procedure
    .input(z.object({ schedule: z.string().max(5000) }))
    .output(SubscriptionScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionSchedulesScheduleRelease: t.procedure
    .input(z.object({ schedule: z.string().max(5000) }))
    .output(SubscriptionScheduleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Subscriptions: t.procedure
    .input(
      z.object({
        collection_method: z.enum(['charge_automatically', 'send_invoice']).exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        current_period_end: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        current_period_start: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        price: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z
          .enum([
            'active',
            'all',
            'canceled',
            'ended',
            'incomplete',
            'incomplete_expired',
            'past_due',
            'paused',
            'trialing',
            'unpaid',
          ])
          .exactOptional(),
        test_clock: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(SubscriptionSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/subscriptions/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Subscriptions: t.procedure.output(SubscriptionSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionsSearch: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        page: z.string().max(5000).exactOptional(),
        query: z.string().max(5000),
      }),
    )
    .output(
      z
        .object({
          data: z.array(SubscriptionSchema),
          has_more: z.boolean(),
          next_page: z.string().max(5000).nullable().exactOptional(),
          object: z
            .literal('search_result')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value.",
            }),
          total_count: z
            .int()
            .meta({
              description:
                'The total number of objects that match the query, only accurate up to 10,000.',
            })
            .exactOptional(),
          url: z.string().max(5000),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionExposedId: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        subscription_exposed_id: z.string().max(5000),
      }),
    )
    .output(SubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsSubscriptionExposedId: t.procedure
    .input(z.object({ subscription_exposed_id: z.string().max(5000) }))
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubscriptionExposedId: t.procedure
    .input(z.object({ subscription_exposed_id: z.string().max(5000) }))
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SubscriptionsSubscriptionExposedIdDiscount: t.procedure
    .input(z.object({ subscription_exposed_id: z.string().max(5000) }))
    .output(DeletedDiscountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsSubscriptionResume: t.procedure
    .input(z.object({ subscription: z.string().max(5000) }))
    .output(SubscriptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxCodes: t.procedure
    .input(
      z.object({
        ending_before: z.string().exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TaxCodeSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxCodesId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(TaxCodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxRates: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        inclusive: z.boolean().exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TaxRateSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/tax_rates/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRates: t.procedure.output(TaxRateSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TaxRatesTaxRate: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        tax_rate: z.string().max(5000),
      }),
    )
    .output(TaxRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TaxRatesTaxRate: t.procedure
    .input(z.object({ tax_rate: z.string().max(5000) }))
    .output(TaxRateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TerminalConfigurations: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        is_account_default: z.boolean().exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TerminalConfigurationSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/terminal\/configurations/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalConfigurations: t.procedure.output(TerminalConfigurationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TerminalConfigurationsConfiguration: t.procedure
    .input(
      z.object({
        configuration: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(z.union([TerminalConfigurationSchema, DeletedTerminalConfigurationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalConfigurationsConfiguration: t.procedure
    .input(z.object({ configuration: z.string().max(5000) }))
    .output(z.union([TerminalConfigurationSchema, DeletedTerminalConfigurationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TerminalConfigurationsConfiguration: t.procedure
    .input(z.object({ configuration: z.string().max(5000) }))
    .output(DeletedTerminalConfigurationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalConnectionTokens: t.procedure.output(TerminalConnectionTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TerminalLocations: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TerminalLocationSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/terminal\/locations/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalLocations: t.procedure.output(TerminalLocationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TerminalLocationsLocation: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        location: z.string().max(5000),
      }),
    )
    .output(z.union([TerminalLocationSchema, DeletedTerminalLocationSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalLocationsLocation: t.procedure
    .input(z.object({ location: z.string().max(5000) }))
    .output(z.union([TerminalLocationSchema, DeletedTerminalLocationSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TerminalLocationsLocation: t.procedure
    .input(z.object({ location: z.string().max(5000) }))
    .output(DeletedTerminalLocationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TerminalReaders: t.procedure
    .input(
      z.object({
        device_type: z
          .enum([
            'bbpos_chipper2x',
            'bbpos_wisepad3',
            'bbpos_wisepos_e',
            'simulated_wisepos_e',
            'stripe_m2',
            'verifone_P400',
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        location: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['offline', 'online']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TerminalReaderSchema).meta({ description: 'A list of readers' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReaders: t.procedure.output(TerminalReaderSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TerminalReadersReader: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        reader: z.string().max(5000),
      }),
    )
    .output(z.union([TerminalReaderSchema, DeletedTerminalReaderSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReader: t.procedure
    .input(z.object({ reader: z.string().max(5000) }))
    .output(z.union([TerminalReaderSchema, DeletedTerminalReaderSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TerminalReadersReader: t.procedure
    .input(z.object({ reader: z.string().max(5000) }))
    .output(DeletedTerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderCancelAction: t.procedure
    .input(z.object({ reader: z.string().max(5000) }))
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderProcessPaymentIntent: t.procedure
    .input(z.object({ reader: z.string().max(5000) }))
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderProcessSetupIntent: t.procedure
    .input(z.object({ reader: z.string().max(5000) }))
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderRefundPayment: t.procedure
    .input(z.object({ reader: z.string().max(5000) }))
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TerminalReadersReaderSetReaderDisplay: t.procedure
    .input(z.object({ reader: z.string().max(5000) }))
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersCustomersCustomerFundCashBalance: t.procedure
    .input(z.object({ customer: z.string().max(5000) }))
    .output(CustomerCashBalanceTransactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersIssuingCardsCardShippingDeliver: t.procedure
    .input(z.object({ card: z.string().max(5000) }))
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersIssuingCardsCardShippingFail: t.procedure
    .input(z.object({ card: z.string().max(5000) }))
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersIssuingCardsCardShippingReturn: t.procedure
    .input(z.object({ card: z.string().max(5000) }))
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersIssuingCardsCardShippingShip: t.procedure
    .input(z.object({ card: z.string().max(5000) }))
    .output(IssuingCardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersRefundsRefundExpire: t.procedure
    .input(z.object({ refund: z.string() }))
    .output(RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTerminalReadersReaderPresentPaymentMethod: t.procedure
    .input(z.object({ reader: z.string().max(5000) }))
    .output(TerminalReaderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TestHelpersTestClocks: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TestHelpersTestClockSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/test_helpers\/test_clocks/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTestClocks: t.procedure.output(TestHelpersTestClockSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TestHelpersTestClocksTestClock: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        test_clock: z.string().max(5000),
      }),
    )
    .output(TestHelpersTestClockSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TestHelpersTestClocksTestClock: t.procedure
    .input(z.object({ test_clock: z.string().max(5000) }))
    .output(DeletedTestHelpersTestClockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTestClocksTestClockAdvance: t.procedure
    .input(z.object({ test_clock: z.string().max(5000) }))
    .output(TestHelpersTestClockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryInboundTransfersIdFail: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(TreasuryInboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryInboundTransfersIdReturn: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(TreasuryInboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryInboundTransfersIdSucceed: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(TreasuryInboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundPaymentsIdFail: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(TreasuryOutboundPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundPaymentsIdPost: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(TreasuryOutboundPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundPaymentsIdReturn: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(TreasuryOutboundPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundTransfersOutboundTransferFail: t.procedure
    .input(z.object({ outbound_transfer: z.string().max(5000) }))
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundTransfersOutboundTransferPost: t.procedure
    .input(z.object({ outbound_transfer: z.string().max(5000) }))
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryOutboundTransfersOutboundTransferReturn: t.procedure
    .input(z.object({ outbound_transfer: z.string().max(5000) }))
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryReceivedCredits: t.procedure
    .output(TreasuryReceivedCreditSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TestHelpersTreasuryReceivedDebits: t.procedure
    .output(TreasuryReceivedDebitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Tokens: t.procedure.output(TokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TokensToken: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        token: z.string().max(5000),
      }),
    )
    .output(TokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Topups: t.procedure
    .input(
      z.object({
        amount: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['canceled', 'failed', 'pending', 'succeeded']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TopupSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/topups/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Topups: t.procedure.output(TopupSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TopupsTopup: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        topup: z.string().max(5000),
      }),
    )
    .output(TopupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TopupsTopup: t.procedure
    .input(z.object({ topup: z.string().max(5000) }))
    .output(TopupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TopupsTopupCancel: t.procedure
    .input(z.object({ topup: z.string().max(5000) }))
    .output(TopupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Transfers: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        destination: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        transfer_group: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TransferSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/transfers/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Transfers: t.procedure.output(TransferSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransfersIdReversals: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        id: z.string().max(5000),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TransferReversalSchema).meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TransfersIdReversals: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(TransferReversalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersTransfer: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        transfer: z.string().max(5000),
      }),
    )
    .output(TransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TransfersTransfer: t.procedure
    .input(z.object({ transfer: z.string().max(5000) }))
    .output(TransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransfersTransferReversalsId: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        id: z.string().max(5000),
        transfer: z.string().max(5000),
      }),
    )
    .output(TransferReversalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TransfersTransferReversalsId: t.procedure
    .input(z.object({ id: z.string().max(5000), transfer: z.string().max(5000) }))
    .output(TransferReversalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryCreditReversals: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string(),
        limit: z.int().exactOptional(),
        received_credit: z.string().max(5000).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['canceled', 'posted', 'processing']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(TreasuryCreditReversalSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryCreditReversals: t.procedure.output(TreasuryCreditReversalSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TreasuryCreditReversalsCreditReversal: t.procedure
    .input(
      z.object({
        credit_reversal: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(TreasuryCreditReversalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryDebitReversals: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string(),
        limit: z.int().exactOptional(),
        received_debit: z.string().max(5000).exactOptional(),
        resolution: z.enum(['lost', 'won']).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['canceled', 'completed', 'processing']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(TreasuryDebitReversalSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryDebitReversals: t.procedure.output(TreasuryDebitReversalSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TreasuryDebitReversalsDebitReversal: t.procedure
    .input(
      z.object({
        debit_reversal: z.string().max(5000),
        expand: z.array(z.string().max(5000)).exactOptional(),
      }),
    )
    .output(TreasuryDebitReversalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryFinancialAccounts: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(TreasuryFinancialAccountSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/treasury\/financial_accounts/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryFinancialAccounts: t.procedure
    .output(TreasuryFinancialAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryFinancialAccountsFinancialAccount: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string().max(5000),
      }),
    )
    .output(TreasuryFinancialAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryFinancialAccountsFinancialAccount: t.procedure
    .input(z.object({ financial_account: z.string().max(5000) }))
    .output(TreasuryFinancialAccountSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryFinancialAccountsFinancialAccountFeatures: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string().max(5000),
      }),
    )
    .output(TreasuryFinancialAccountFeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryFinancialAccountsFinancialAccountFeatures: t.procedure
    .input(z.object({ financial_account: z.string().max(5000) }))
    .output(TreasuryFinancialAccountFeaturesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryInboundTransfers: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['canceled', 'failed', 'processing', 'succeeded']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(TreasuryInboundTransferSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryInboundTransfers: t.procedure.output(TreasuryInboundTransferSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TreasuryInboundTransfersId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(TreasuryInboundTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryInboundTransfersInboundTransferCancel: t.procedure
    .input(z.object({ inbound_transfer: z.string().max(5000) }))
    .output(TreasuryInboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryOutboundPayments: t.procedure
    .input(
      z.object({
        customer: z.string().max(5000).exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['canceled', 'failed', 'posted', 'processing', 'returned']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(TreasuryOutboundPaymentSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/treasury\/outbound_payments/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryOutboundPayments: t.procedure.output(TreasuryOutboundPaymentSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TreasuryOutboundPaymentsId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(TreasuryOutboundPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryOutboundPaymentsIdCancel: t.procedure
    .input(z.object({ id: z.string().max(5000) }))
    .output(TreasuryOutboundPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryOutboundTransfers: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['canceled', 'failed', 'posted', 'processing', 'returned']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(TreasuryOutboundTransferSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryOutboundTransfers: t.procedure
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryOutboundTransfersOutboundTransfer: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        outbound_transfer: z.string().max(5000),
      }),
    )
    .output(TreasuryOutboundTransferSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TreasuryOutboundTransfersOutboundTransferCancel: t.procedure
    .input(z.object({ outbound_transfer: z.string().max(5000) }))
    .output(TreasuryOutboundTransferSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryReceivedCredits: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string(),
        limit: z.int().exactOptional(),
        linked_flows: z
          .object({
            source_flow_type: z.enum(['credit_reversal', 'other', 'outbound_payment', 'payout']),
          })
          .exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['failed', 'succeeded']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(TreasuryReceivedCreditSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryReceivedCreditsId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(TreasuryReceivedCreditSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryReceivedDebits: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['failed', 'succeeded']).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(TreasuryReceivedDebitSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryReceivedDebitsId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(TreasuryReceivedDebitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryTransactionEntries: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        effective_at: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string(),
        limit: z.int().exactOptional(),
        order_by: z.enum(['created', 'effective_at']).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        transaction: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(TreasuryTransactionEntrySchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/treasury\/transaction_entries/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryTransactionEntriesId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(TreasuryTransactionEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryTransactions: t.procedure
    .input(
      z.object({
        created: z
          .union([
            z.object({
              gt: z.int().exactOptional(),
              gte: z.int().exactOptional(),
              lt: z.int().exactOptional(),
              lte: z.int().exactOptional(),
            }),
            z.int(),
          ])
          .exactOptional(),
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        financial_account: z.string(),
        limit: z.int().exactOptional(),
        order_by: z.enum(['created', 'posted_at']).exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
        status: z.enum(['open', 'posted', 'void']).exactOptional(),
        status_transitions: z
          .object({
            posted_at: z
              .union([
                z.object({
                  gt: z.int().exactOptional(),
                  gte: z.int().exactOptional(),
                  lt: z.int().exactOptional(),
                  lte: z.int().exactOptional(),
                }),
                z.int(),
              ])
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(TreasuryTransactionSchema)
            .meta({ description: 'Details about each object.' }),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TreasuryTransactionsId: t.procedure
    .input(
      z.object({ expand: z.array(z.string().max(5000)).exactOptional(), id: z.string().max(5000) }),
    )
    .output(TreasuryTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WebhookEndpoints: t.procedure
    .input(
      z.object({
        ending_before: z.string().max(5000).exactOptional(),
        expand: z.array(z.string().max(5000)).exactOptional(),
        limit: z.int().exactOptional(),
        starting_after: z.string().max(5000).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z.array(WebhookEndpointSchema),
          has_more: z
            .boolean()
            .meta({
              description:
                'True if this list has another page of items after this one that can be fetched.',
            }),
          object: z
            .literal('list')
            .meta({
              description:
                "String representing the object's type. Objects of the same type share the same value. Always has the value `list`.",
            }),
          url: z
            .string()
            .regex(/^\/v1\/webhook_endpoints/)
            .max(5000)
            .meta({ description: 'The URL where this list can be accessed.' }),
        })
        .meta({ description: '' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebhookEndpoints: t.procedure.output(WebhookEndpointSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1WebhookEndpointsWebhookEndpoint: t.procedure
    .input(
      z.object({
        expand: z.array(z.string().max(5000)).exactOptional(),
        webhook_endpoint: z.string().max(5000),
      }),
    )
    .output(WebhookEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WebhookEndpointsWebhookEndpoint: t.procedure
    .input(z.object({ webhook_endpoint: z.string().max(5000) }))
    .output(WebhookEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WebhookEndpointsWebhookEndpoint: t.procedure
    .input(z.object({ webhook_endpoint: z.string().max(5000) }))
    .output(DeletedWebhookEndpointSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
