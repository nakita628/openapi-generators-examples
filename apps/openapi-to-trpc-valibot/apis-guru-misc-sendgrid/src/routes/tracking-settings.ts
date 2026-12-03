import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ClickTrackingSchema,
  GoogleAnalyticsSettingsSchema,
  SubscriptionTrackingSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const trackingSettingsRouter = t.router({
  getTrackingSettings: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.pipe(
            v.array(
              v.partial(
                v.object({
                  description: v.pipe(
                    v.string(),
                    v.description('A description about the event that is being tracked.'),
                  ),
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Indicates if this tracking setting is currently enabled.'),
                  ),
                  name: v.pipe(v.string(), v.description('The name of the event being tracked.')),
                  title: v.pipe(v.string(), v.description('The title of the tracking setting.')),
                }),
              ),
            ),
            v.description('The list of all tracking settings.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrackingSettingsClick: t.procedure.output(ClickTrackingSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTrackingSettingsClick: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('The setting you want to use for click tracking.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ enabled: true }] }),
      ),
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
      v.object({
        enabled: v.pipe(v.boolean(), v.description('Indicates if open tracking is enabled.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTrackingSettingsOpen: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('The new status that you want to set for open tracking.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ enabled: true }] }),
      ),
    )
    .output(
      v.object({
        enabled: v.pipe(v.boolean(), v.description('Indicates if open tracking is enabled.')),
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
