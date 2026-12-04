import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          beginDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
          endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
          subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          customerEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
          status: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubscriptionCycleResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubCyclesCycleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cycleId: Schema.NullOr(Schema.String) })))
    .output(Schema.toStandardSchemaV1(SubscriptionCycleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubCyclesCycleIdRetry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cycleId: Schema.NullOr(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
          status: Schema.optionalKey(Schema.NullOr(Schema.String)),
          addressId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          paymentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          nextPurchaseDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
          originalOrderId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SubscriptionGroupResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(SimulateResponseVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })))
    .output(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRnsPubSubscriptionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['4002961'] }),
          isSkipped: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'When set as `true`, it means the shopper asked to skip the next subscription order, and when set as `false`, no subscription order is going to be skipped.',
              jsonSchemaExamples: [false],
            }),
          ),
          plan: Schema.optionalKey(PlanThinRequestSchema),
          purchaseSettings: Schema.optionalKey(PurchaseSettingsThinRequestSchema),
          shippingAddress: Schema.optionalKey(ShippingAddressSchema),
          status: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Status to which you wish to update the subscription. The accepted values are: \r\n- `ACTIVE` \r\n- `PAUSED` \r\n- `CANCELLED` \r\n- `EXPIRED` \r\n- `MISSING`',
              jsonSchemaExamples: ['ACTIVE'],
            }),
          ),
          title: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Name of the subscription.',
              jsonSchemaExamples: ['catFood'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String),
          manualPrice: Schema.NullOr(Schema.Number.check(Schema.isInt32()))
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Manual price.', jsonSchemaExamples: [40] }),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Amount of units in the cart.',
              jsonSchemaExamples: [5],
            }),
          ),
          skuId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'SKU ID.',
              jsonSchemaExamples: ['12'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiRnsPubSubscriptionsIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.NullOr(Schema.String), itemId: Schema.NullOr(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiRnsPubSubscriptionsIdItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.NullOr(Schema.String),
          itemId: Schema.NullOr(Schema.String),
          isSkipped: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          manualPrice: Schema.NullOr(Schema.Number.check(Schema.isInt32()))
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Manual price.', jsonSchemaExamples: [40] }),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Amount of units in the cart.',
              jsonSchemaExamples: [5],
            }),
          ),
          status: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPubSubscriptionsIdSimulate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })))
    .output(Schema.toStandardSchemaV1(SimulateResponseVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPubSubscriptionsSubscriptionIdConversationMessage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('123456789abc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            attachmentNames: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({ description: 'Attachment names.' }),
            ),
            body: Schema.optionalKey(
              Schema.String.annotate({ description: "HTML content of the message's body." }),
            ),
            date: Schema.optionalKey(Schema.String.annotate({ description: 'Date of message.' })),
            firstWords: Schema.optionalKey(
              Schema.String.annotate({ description: 'First words of the message text.' }),
            ),
            from: Schema.optionalKey(
              Schema.Struct({
                aliasMaskType: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Alias mask type.' }),
                ),
                conversationRelatedTo: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'ID of the subscription related to the message.',
                  }),
                ),
                conversationSubject: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Subject of conversation.' }),
                ),
                email: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Email address.' }),
                ),
                emailAlias: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Email alias.' }),
                ),
                name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
                role: Schema.optionalKey(Schema.String.annotate({ description: 'Role.' })),
              }).annotate({ description: 'Information regarding the message sender.' }),
            ),
            hasAttachment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Indicates whether the message has at least one attachment.',
              }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Message ID' })),
            subject: Schema.optionalKey(
              Schema.String.annotate({ description: 'Message subject.' }),
            ),
            to: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  aliasMaskType: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Alias mask type.' }),
                  ),
                  conversationRelatedTo: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the subscription related to the message.',
                    }),
                  ),
                  conversationSubject: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Subject of conversation.' }),
                  ),
                  email: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Email address.' }),
                  ),
                  emailAlias: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Email alias.' }),
                  ),
                  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name.' })),
                  role: Schema.optionalKey(Schema.String.annotate({ description: 'Role.' })),
                }),
              ).annotate({ description: 'Information regarding the message receivers.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          periodicity: Schema.optionalKey(Schema.NullOr(Schema.String)),
          interval: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          size: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(15)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(StorePlanSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtPlansId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })))
    .output(Schema.toStandardSchemaV1(StorePlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtReports: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SubscriptionReportSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiRnsPvtReportsReportNameDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportName: Schema.NullOr(Schema.String),
          email: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('receiver@email.com')),
          ),
          beginDate: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2022-09-01'))),
          endDate: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('2022-10-01'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsPvtReportsReportNameDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportName: Schema.NullOr(Schema.String),
          documentId: Schema.NullOr(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRnsSettings: t.procedure.output(Schema.toStandardSchemaV1(SettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiRnsSettings: t.procedure
    .input(Schema.toStandardSchemaV1(SettingsSchema))
    .output(Schema.toStandardSchemaV1(SettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
