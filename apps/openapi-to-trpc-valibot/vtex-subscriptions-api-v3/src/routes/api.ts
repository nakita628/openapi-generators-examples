import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        beginDate: v.optional(v.nullable(v.string())),
        endDate: v.optional(v.nullable(v.string())),
        subscriptionId: v.optional(v.nullable(v.string())),
        customerEmail: v.optional(v.nullable(v.string())),
        status: v.optional(v.nullable(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          15,
        ),
      }),
    )
    .output(v.array(SubscriptionCycleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubCyclesCycleId: t.procedure
    .input(v.object({ cycleId: v.nullable(v.string()) }))
    .output(SubscriptionCycleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubCyclesCycleIdRetry: t.procedure
    .input(v.object({ cycleId: v.nullable(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptions: t.procedure
    .input(
      v.object({
        customerEmail: v.optional(v.nullable(v.string())),
        status: v.optional(v.nullable(v.string())),
        addressId: v.optional(v.nullable(v.string())),
        paymentId: v.optional(v.nullable(v.string())),
        planId: v.optional(v.nullable(v.string())),
        nextPurchaseDate: v.optional(v.nullable(v.string())),
        originalOrderId: v.optional(v.nullable(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          15,
        ),
      }),
    )
    .output(v.array(SubscriptionGroupResponseSchema))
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
    .input(v.object({ id: v.nullable(v.string()) }))
    .output(SubscriptionGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRnsPubSubscriptionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['4002961'] })),
        isSkipped: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        plan: v.optional(PlanThinRequestSchema),
        purchaseSettings: v.optional(PurchaseSettingsThinRequestSchema),
        shippingAddress: v.optional(ShippingAddressSchema),
        status: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
            ),
            v.metadata({ examples: ['ACTIVE'] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Name of the subscription.'),
            v.metadata({ examples: ['catFood'] }),
          ),
        ),
      }),
    )
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsIdItems: t.procedure
    .input(
      v.object({
        id: v.nullable(v.string()),
        manualPrice: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            null,
          ),
          v.description('Manual price.'),
          v.metadata({ examples: [40] }),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Amount of units in the cart.'),
            v.metadata({ examples: [5] }),
          ),
        ),
        skuId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('SKU ID.'),
            v.metadata({ examples: ['12'] }),
          ),
        ),
      }),
    )
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRnsPubSubscriptionsIdItemsItemId: t.procedure
    .input(v.object({ id: v.nullable(v.string()), itemId: v.nullable(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRnsPubSubscriptionsIdItemsItemId: t.procedure
    .input(
      v.object({
        id: v.nullable(v.string()),
        itemId: v.nullable(v.string()),
        isSkipped: v.optional(v.nullable(v.boolean())),
        manualPrice: v.pipe(
          v.optional(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            null,
          ),
          v.description('Manual price.'),
          v.metadata({ examples: [40] }),
        ),
        quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Amount of units in the cart.'),
            v.metadata({ examples: [5] }),
          ),
        ),
        status: v.optional(v.nullable(v.string())),
      }),
    )
    .output(SubscriptionGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsIdSimulate: t.procedure
    .input(v.object({ id: v.nullable(v.string()) }))
    .output(SimulateResponseVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptionsSubscriptionIdConversationMessage: t.procedure
    .input(v.object({ subscriptionId: v.optional(v.string(), '123456789abc') }))
    .output(
      v.array(
        v.partial(
          v.object({
            attachmentNames: v.pipe(v.array(v.string()), v.description('Attachment names.')),
            body: v.pipe(v.string(), v.description("HTML content of the message's body.")),
            date: v.pipe(v.string(), v.description('Date of message.')),
            firstWords: v.pipe(v.string(), v.description('First words of the message text.')),
            from: v.pipe(
              v.partial(
                v.object({
                  aliasMaskType: v.pipe(v.string(), v.description('Alias mask type.')),
                  conversationRelatedTo: v.pipe(
                    v.string(),
                    v.description('ID of the subscription related to the message.'),
                  ),
                  conversationSubject: v.pipe(
                    v.string(),
                    v.description('Subject of conversation.'),
                  ),
                  email: v.pipe(v.string(), v.description('Email address.')),
                  emailAlias: v.pipe(v.string(), v.description('Email alias.')),
                  name: v.pipe(v.string(), v.description('Name.')),
                  role: v.pipe(v.string(), v.description('Role.')),
                }),
              ),
              v.description('Information regarding the message sender.'),
            ),
            hasAttachment: v.pipe(
              v.boolean(),
              v.description('Indicates whether the message has at least one attachment.'),
            ),
            id: v.pipe(v.string(), v.description('Message ID')),
            subject: v.pipe(v.string(), v.description('Message subject.')),
            to: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    aliasMaskType: v.pipe(v.string(), v.description('Alias mask type.')),
                    conversationRelatedTo: v.pipe(
                      v.string(),
                      v.description('ID of the subscription related to the message.'),
                    ),
                    conversationSubject: v.pipe(
                      v.string(),
                      v.description('Subject of conversation.'),
                    ),
                    email: v.pipe(v.string(), v.description('Email address.')),
                    emailAlias: v.pipe(v.string(), v.description('Email alias.')),
                    name: v.pipe(v.string(), v.description('Name.')),
                    role: v.pipe(v.string(), v.description('Role.')),
                  }),
                ),
              ),
              v.description('Information regarding the message receivers.'),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtPlans: t.procedure
    .input(
      v.object({
        periodicity: v.optional(v.nullable(v.string())),
        interval: v.optional(v.nullable(v.string())),
        page: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        size: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          15,
        ),
      }),
    )
    .output(v.array(StorePlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtPlansId: t.procedure
    .input(v.object({ id: v.nullable(v.string()) }))
    .output(StorePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtReports: t.procedure.output(v.array(SubscriptionReportSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRnsPvtReportsReportNameDocuments: t.procedure
    .input(
      v.object({
        reportName: v.nullable(v.string()),
        email: v.optional(v.string(), 'receiver@email.com'),
        beginDate: v.optional(v.string(), '2022-09-01'),
        endDate: v.optional(v.string(), '2022-10-01'),
      }),
    )
    .output(ReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtReportsReportNameDocumentsDocumentId: t.procedure
    .input(v.object({ reportName: v.nullable(v.string()), documentId: v.nullable(v.string()) }))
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
