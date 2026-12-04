import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  PlanThinRequestSchema,
  PurchaseSettingsThinRequestSchema,
  ReportResponseSchema,
  SettingsSchema,
  ShippingAddressSchema,
  SimulateResponseVOSchema,
  StorePlanSchema,
  SubscriptionCycleResponseSchema,
  SubscriptionGroupRequestSchema,
  SubscriptionGroupResponseSchema,
  SubscriptionReportSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiRnsPubCycles: t.procedure
    .input(
      z.object({
        beginDate: z.string().nullable().exactOptional(),
        endDate: z.string().nullable().exactOptional(),
        subscriptionId: z.string().nullable().exactOptional(),
        customerEmail: z.string().nullable().exactOptional(),
        status: z.string().nullable().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        size: z.int32().default(15).exactOptional(),
      }),
    )
    .output(z.array(SubscriptionCycleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubCyclesCycleId: t.procedure
    .input(z.object({ cycleId: z.string().nullable() }))
    .output(SubscriptionCycleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubCyclesCycleIdRetry: t.procedure
    .input(z.object({ cycleId: z.string().nullable() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptions: t.procedure
    .input(
      z.object({
        customerEmail: z.string().nullable().exactOptional(),
        status: z.string().nullable().exactOptional(),
        addressId: z.string().nullable().exactOptional(),
        paymentId: z.string().nullable().exactOptional(),
        planId: z.string().nullable().exactOptional(),
        nextPurchaseDate: z.string().nullable().exactOptional(),
        originalOrderId: z.string().nullable().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        size: z.int32().default(15).exactOptional(),
      }),
    )
    .output(z.array(SubscriptionGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptions: t.procedure
    .input(SubscriptionGroupRequestSchema)
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsSimulate: t.procedure
    .input(SubscriptionGroupRequestSchema)
    .output(SimulateResponseVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptionsId: t.procedure
    .input(z.object({ id: z.string().nullable() }))
    .output(SubscriptionGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRnsPubSubscriptionsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['4002961'] }),
        isSkipped: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
            examples: [false],
          })
          .exactOptional(),
        plan: PlanThinRequestSchema.exactOptional(),
        purchaseSettings: PurchaseSettingsThinRequestSchema.exactOptional(),
        shippingAddress: ShippingAddressSchema.exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({
            description:
              'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
            examples: ['ACTIVE'],
          })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ description: 'Name of the subscription.', examples: ['catFood'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsIdItems: t.procedure
    .input(
      z.object({
        id: z.string().nullable(),
        manualPrice: z
          .int32()
          .nullable()
          .default(null)
          .meta({ description: 'Manual price.', examples: [40] })
          .exactOptional(),
        quantity: z
          .int32()
          .meta({ description: 'Amount of units in the cart.', examples: [5] })
          .exactOptional(),
        skuId: z
          .string()
          .nullable()
          .meta({ description: 'SKU ID.', examples: ['12'] })
          .exactOptional(),
      }),
    )
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRnsPubSubscriptionsIdItemsItemId: t.procedure
    .input(z.object({ id: z.string().nullable(), itemId: z.string().nullable() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRnsPubSubscriptionsIdItemsItemId: t.procedure
    .input(
      z.object({
        id: z.string().nullable(),
        itemId: z.string().nullable(),
        isSkipped: z.boolean().nullable().exactOptional(),
        manualPrice: z
          .int32()
          .nullable()
          .default(null)
          .meta({ description: 'Manual price.', examples: [40] })
          .exactOptional(),
        quantity: z
          .int32()
          .meta({ description: 'Amount of units in the cart.', examples: [5] })
          .exactOptional(),
        status: z.string().nullable().exactOptional(),
      }),
    )
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsIdSimulate: t.procedure
    .input(z.object({ id: z.string().nullable() }))
    .output(SimulateResponseVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptionsSubscriptionIdConversationMessage: t.procedure
    .input(z.object({ subscriptionId: z.string().default('123456789abc') }))
    .output(
      z.array(
        z.object({
          attachmentNames: z
            .array(z.string())
            .meta({ description: 'Attachment names.' })
            .exactOptional(),
          body: z
            .string()
            .meta({ description: "HTML content of the message's body." })
            .exactOptional(),
          date: z.string().meta({ description: 'Date of message.' }).exactOptional(),
          firstWords: z
            .string()
            .meta({ description: 'First words of the message text.' })
            .exactOptional(),
          from: z
            .object({
              aliasMaskType: z.string().meta({ description: 'Alias mask type.' }).exactOptional(),
              conversationRelatedTo: z
                .string()
                .meta({ description: 'ID of the subscription related to the message.' })
                .exactOptional(),
              conversationSubject: z
                .string()
                .meta({ description: 'Subject of conversation.' })
                .exactOptional(),
              email: z.string().meta({ description: 'Email address.' }).exactOptional(),
              emailAlias: z.string().meta({ description: 'Email alias.' }).exactOptional(),
              name: z.string().meta({ description: 'Name.' }).exactOptional(),
              role: z.string().meta({ description: 'Role.' }).exactOptional(),
            })
            .meta({ description: 'Information regarding the message sender.' })
            .exactOptional(),
          hasAttachment: z
            .boolean()
            .meta({ description: 'Indicates whether the message has at least one attachment.' })
            .exactOptional(),
          id: z.string().meta({ description: 'Message ID' }).exactOptional(),
          subject: z.string().meta({ description: 'Message subject.' }).exactOptional(),
          to: z
            .array(
              z.object({
                aliasMaskType: z.string().meta({ description: 'Alias mask type.' }).exactOptional(),
                conversationRelatedTo: z
                  .string()
                  .meta({ description: 'ID of the subscription related to the message.' })
                  .exactOptional(),
                conversationSubject: z
                  .string()
                  .meta({ description: 'Subject of conversation.' })
                  .exactOptional(),
                email: z.string().meta({ description: 'Email address.' }).exactOptional(),
                emailAlias: z.string().meta({ description: 'Email alias.' }).exactOptional(),
                name: z.string().meta({ description: 'Name.' }).exactOptional(),
                role: z.string().meta({ description: 'Role.' }).exactOptional(),
              }),
            )
            .meta({ description: 'Information regarding the message receivers.' })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtPlans: t.procedure
    .input(
      z.object({
        periodicity: z.string().nullable().exactOptional(),
        interval: z.string().nullable().exactOptional(),
        page: z.int32().default(1).exactOptional(),
        size: z.int32().default(15).exactOptional(),
      }),
    )
    .output(z.array(StorePlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtPlansId: t.procedure
    .input(z.object({ id: z.string().nullable() }))
    .output(StorePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtReports: t.procedure.output(z.array(SubscriptionReportSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRnsPvtReportsReportNameDocuments: t.procedure
    .input(
      z.object({
        reportName: z.string().nullable(),
        email: z.string().default('receiver@email.com').exactOptional(),
        beginDate: z.string().default('2022-09-01').exactOptional(),
        endDate: z.string().default('2022-10-01').exactOptional(),
      }),
    )
    .output(ReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtReportsReportNameDocumentsDocumentId: t.procedure
    .input(z.object({ reportName: z.string().nullable(), documentId: z.string().nullable() }))
    .output(ReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsSettings: t.procedure.output(SettingsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRnsSettings: t.procedure
    .input(SettingsSchema)
    .output(SettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
