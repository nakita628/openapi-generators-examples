import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ChannelSubscriptionsWithDerivedFieldSchema,
  CommunicationChannelsSchema,
  CommunicationPreferencesSchema,
  CommunicationTypesSchema,
  ConsumerCreateResponseSchema,
  ConsumerMarketingPreferenceSchema,
} from '../components'

const t = initTRPC.create()

export const consumersRouter = t.router({
  getConsumersTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          emailAddress: Schema.String,
          accountType: Schema.Literal('registered').pipe(
            Schema.withDecodingDefault(Effect.succeed('registered')),
          ),
          count: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersTenant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          emailAddress: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            Schema.makeFilter((input) => [...input].length <= 160, {
              expected: 'a string of at most 160 characters',
            }),
          ).annotate({ description: "The consumer's email address" }),
          firstName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 160, {
              expected: 'a string of at most 160 characters',
            }),
          ).annotate({ description: "The consumer's first name" }),
          lastName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 160, {
              expected: 'a string of at most 160 characters',
            }),
          ).annotate({ description: "The consumer's last name" }),
          marketingPreferences: Schema.optionalKey(
            ConsumerMarketingPreferenceSchema.annotate({
              description: 'The selected marketing preferences for the consumer',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 160, {
                expected: 'a string of at most 160 characters',
              }),
            ).annotate({ description: "The consumer's password" }),
          ),
          registrationSource: Schema.Literals(['Native', 'Guest'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('Native')))
            .annotate({
              description:
                'The registration source of the consumer. Australia and New Zealand only support Guest',
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsumerCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersTenantMeCommunicationPreferences: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.String })))
    .output(Schema.toStandardSchemaV1(CommunicationPreferencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConsumersTenantMeCommunicationPreferencesType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, type: CommunicationTypesSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSubscriptionsWithDerivedFieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConsumersTenantMeCommunicationPreferencesType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          type: CommunicationTypesSchema,
          subscribedChannels: Schema.optionalKey(
            Schema.Array(CommunicationChannelsSchema).annotate({
              description: 'The list of channels that the consumer should only be subscribed to.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          type: CommunicationTypesSchema,
          channel: CommunicationChannelsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConsumersTenantMeCommunicationPreferencesTypeSubscribedChannelsChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          type: CommunicationTypesSchema,
          channel: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
