import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ClickTrackingSchema,
  GoogleAnalyticsSettingsSchema,
  SubscriptionTrackingSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const trackingSettingsRouter = t.router({
  getTrackingSettings: t.procedure
    .output(
      z.object({
        result: z
          .array(
            z.object({
              description: z
                .string()
                .meta({ description: 'A description about the event that is being tracked.' })
                .exactOptional(),
              enabled: z
                .boolean()
                .meta({ description: 'Indicates if this tracking setting is currently enabled.' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the event being tracked.' })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the tracking setting.' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The list of all tracking settings.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsClick: t.procedure.output(ClickTrackingSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTrackingSettingsClick: t.procedure
    .input(
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'The setting you want to use for click tracking.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true }] }),
    )
    .output(ClickTrackingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsGoogleAnalytics: t.procedure
    .output(GoogleAnalyticsSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsGoogleAnalytics: t.procedure
    .input(GoogleAnalyticsSettingsSchema)
    .output(GoogleAnalyticsSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsOpen: t.procedure
    .output(
      z.object({
        enabled: z.boolean().meta({ description: 'Indicates if open tracking is enabled.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsOpen: t.procedure
    .input(
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'The new status that you want to set for open tracking.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enabled: true }] }),
    )
    .output(
      z.object({
        enabled: z.boolean().meta({ description: 'Indicates if open tracking is enabled.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsSubscription: t.procedure
    .output(SubscriptionTrackingSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsSubscription: t.procedure
    .input(SubscriptionTrackingSettingsSchema)
    .output(SubscriptionTrackingSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
