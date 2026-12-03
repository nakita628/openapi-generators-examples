import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ClickTrackingSchema,
  GoogleAnalyticsSettingsSchema,
  SubscriptionTrackingSettingsSchema,
} from '../components'

export const getTrackingSettings = os
  .route({
    method: 'GET',
    path: '/tracking_settings',
    tags: ['Settings - Tracking'],
    summary: 'Retrieve Tracking Settings',
    description:
      '**This endpoint allows you to retrieve a list of all tracking settings on your account.**',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrackingSettingsClick = os
  .route({
    method: 'GET',
    path: '/tracking_settings/click',
    tags: ['Settings - Tracking'],
    summary: 'Retrieve Click Track Settings',
    description:
      '**This endpoint allows you to retrieve your current click tracking setting.**\n\nClick Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).\n\nClick tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email',
  })
  .output(ClickTrackingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTrackingSettingsClick = os
  .route({
    method: 'PATCH',
    path: '/tracking_settings/click',
    tags: ['Settings - Tracking'],
    summary: 'Update Click Tracking Settings',
    description:
      '**This endpoint allows you to enable or disable your current click tracking setting.**\n\nClick Tracking overrides all the links and URLs in your emails and points them to either SendGrid’s servers or the domain with which you branded your link. When a customer clicks a link, SendGrid tracks those [clicks](https://sendgrid.com/docs/glossary/clicks/).\n\nClick tracking helps you understand how users are engaging with your communications. SendGrid can track up to 1000 links per email',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrackingSettingsGoogleAnalytics = os
  .route({
    method: 'GET',
    path: '/tracking_settings/google_analytics',
    tags: ['Settings - Tracking'],
    summary: 'Retrieve Google Analytics Settings',
    description:
      '**This endpoint allows you to retrieve your current setting for Google Analytics.**\n\n\nGoogle Analytics helps you understand how users got to your site and what they\'re doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).\n\nWe default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).',
  })
  .output(GoogleAnalyticsSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTrackingSettingsGoogleAnalytics = os
  .route({
    method: 'PATCH',
    path: '/tracking_settings/google_analytics',
    tags: ['Settings - Tracking'],
    summary: 'Update Google Analytics Settings',
    description:
      '**This endpoint allows you to update your current setting for Google Analytics.**\n\nGoogle Analytics helps you understand how users got to your site and what they\'re doing there. For more information about using Google Analytics, please refer to [Google’s URL Builder](https://support.google.com/analytics/answer/1033867?hl=en) and their article on ["Best Practices for Campaign Building"](https://support.google.com/analytics/answer/1037445).\n\nWe default the settings to Google’s recommendations. For more information, see [Google Analytics Demystified](https://sendgrid.com/docs/ui/analytics-and-reporting/google-analytics/).',
  })
  .input(GoogleAnalyticsSettingsSchema)
  .output(GoogleAnalyticsSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrackingSettingsOpen = os
  .route({
    method: 'GET',
    path: '/tracking_settings/open',
    tags: ['Settings - Tracking'],
    summary: 'Get Open Tracking Settings',
    description:
      '**This endpoint allows you to retrieve your current settings for open tracking.**\n\nOpen Tracking adds an invisible image at the end of the email which can track email opens.\n\nIf the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.\n\nThese events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.',
  })
  .output(
    z.object({
      enabled: z.boolean().meta({ description: 'Indicates if open tracking is enabled.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTrackingSettingsOpen = os
  .route({
    method: 'PATCH',
    path: '/tracking_settings/open',
    tags: ['Settings - Tracking'],
    summary: 'Update Open Tracking Settings',
    description:
      '**This endpoint allows you to update your current settings for open tracking.**\n\nOpen Tracking adds an invisible image at the end of the email which can track email opens.\n\nIf the email recipient has images enabled on their email client, a request to SendGrid’s server for the invisible image is executed and an open event is logged.\n\nThese events are logged in the Statistics portal, Email Activity interface, and are reported by the Event Webhook.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrackingSettingsSubscription = os
  .route({
    method: 'GET',
    path: '/tracking_settings/subscription',
    tags: ['Settings - Tracking'],
    summary: 'Retrieve Subscription Tracking Settings',
    description:
      '**This endpoint allows you to retrieve your current settings for subscription tracking.**\n\nSubscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.',
  })
  .output(SubscriptionTrackingSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTrackingSettingsSubscription = os
  .route({
    method: 'PATCH',
    path: '/tracking_settings/subscription',
    tags: ['Settings - Tracking'],
    summary: 'Update Subscription Tracking Settings',
    description:
      '**This endpoint allows you to update your current settings for subscription tracking.**\n\nSubscription tracking adds links to the bottom of your emails that allows your recipients to subscribe to, or unsubscribe from, your emails.',
  })
  .input(SubscriptionTrackingSettingsSchema)
  .output(SubscriptionTrackingSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
