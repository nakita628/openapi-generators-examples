import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ClickTrackingSchema,
  GoogleAnalyticsSettingsSchema,
  SubscriptionTrackingSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const trackingSettingsRouter = t.router({
  getTrackingSettings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A description about the event that is being tracked.',
                  }),
                ),
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description: 'Indicates if this tracking setting is currently enabled.',
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the event being tracked.' }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The title of the tracking setting.' }),
                ),
              }),
            ).annotate({ description: 'The list of all tracking settings.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsClick: t.procedure
    .output(Schema.toStandardSchemaV1(ClickTrackingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsClick: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The setting you want to use for click tracking.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ enabled: true }] }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClickTrackingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsGoogleAnalytics: t.procedure
    .output(Schema.toStandardSchemaV1(GoogleAnalyticsSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsGoogleAnalytics: t.procedure
    .input(Schema.toStandardSchemaV1(GoogleAnalyticsSettingsSchema))
    .output(Schema.toStandardSchemaV1(GoogleAnalyticsSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsOpen: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Indicates if open tracking is enabled.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The new status that you want to set for open tracking.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ enabled: true }] }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Indicates if open tracking is enabled.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsSubscription: t.procedure
    .output(Schema.toStandardSchemaV1(SubscriptionTrackingSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionTrackingSettingsSchema))
    .output(Schema.toStandardSchemaV1(SubscriptionTrackingSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
