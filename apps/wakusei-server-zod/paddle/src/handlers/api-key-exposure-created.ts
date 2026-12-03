import { os } from '@orpc/server'
import * as z from 'zod'

export const postApiKeyExposureCreated = os
  .route({
    method: 'POST',
    path: '/api_key_exposure.created',
    tags: ['API keys'],
    summary: 'api_key_exposure.created',
    description: 'Occurs when an API key has been detected as exposed.',
    successDescription:
      "Respond with an HTTP 200 status code within 5 seconds to let Paddle know that you successfully received the message.\n\nIf your server sends another kind of status code or doesn't respond, Paddle automatically retries using an exponential backoff schedule.",
  })
  .input(
    z.object({
      event_id: z
        .string()
        .regex(/^evt_[a-z\d]{26}$/)
        .meta({
          description: 'Unique Paddle ID for this event, prefixed with `evt_`.',
          examples: ['evt_01gks14ge726w50ch2tmaw2a1x'],
        }),
      event_type: z
        .enum([
          'address.created',
          'address.imported',
          'address.updated',
          'adjustment.created',
          'adjustment.updated',
          'api_key.created',
          'api_key.expired',
          'api_key.expiring',
          'api_key.revoked',
          'api_key.updated',
          'api_key_exposure.created',
          'business.created',
          'business.imported',
          'business.updated',
          'client_token.created',
          'client_token.revoked',
          'client_token.updated',
          'customer.created',
          'customer.imported',
          'customer.updated',
          'discount.created',
          'discount.imported',
          'discount.updated',
          'discount_group.created',
          'discount_group.updated',
          'payment_method.saved',
          'payment_method.deleted',
          'payout.created',
          'payout.paid',
          'price.created',
          'price.imported',
          'price.updated',
          'product.created',
          'product.imported',
          'product.updated',
          'report.created',
          'report.updated',
          'subscription.activated',
          'subscription.canceled',
          'subscription.created',
          'subscription.imported',
          'subscription.past_due',
          'subscription.paused',
          'subscription.resumed',
          'subscription.trialing',
          'subscription.updated',
          'transaction.billed',
          'transaction.canceled',
          'transaction.completed',
          'transaction.created',
          'transaction.paid',
          'transaction.past_due',
          'transaction.payment_failed',
          'transaction.ready',
          'transaction.revised',
          'transaction.updated',
        ])
        .meta({ description: 'Type of event sent by Paddle, in the format `entity.event_type`.' }),
      occurred_at: z.iso
        .datetime({ offset: true })
        .meta({
          description: 'RFC 3339 datetime string of when this event occurred.',
          examples: ['2024-10-12T07:20:50.52Z'],
        }),
      notification_id: z
        .string()
        .regex(/^ntf_[a-z\d]{26}$/)
        .meta({
          description: 'Unique Paddle ID for this notification, prefixed with `ntf_`.',
          examples: ['ntf_01ghbkd0frb9k95cnhwd1bxpvk'],
        }),
      data: z
        .object({
          id: z
            .string()
            .regex(/^apkexp_[a-z\d]{26}$/)
            .meta({
              description:
                'Unique Paddle ID for this API key exposure entity, prefixed with `apkexp_`.',
              examples: ['apkexp_01jkas9tppn3bhadwpcyag45zd'],
            }),
          api_key_id: z
            .string()
            .regex(/^apikey_[a-z\d]{26}$/)
            .meta({
              description: 'Unique Paddle ID for this API key entity, prefixed with `apikey_`.',
              examples: ['apikey_01gm106t81w94gyjgsaqypkjkl'],
            }),
          risk_level: z.enum(['high', 'low']).meta({ description: 'Risk level of this exposure.' }),
          action_taken: z
            .enum(['revoked', 'none'])
            .meta({ description: 'Action performed by Paddle as a result of this exposure.' }),
          source: z.literal('github').meta({ description: 'Source of this exposure.' }),
          reference: z
            .string()
            .min(1)
            .max(250)
            .meta({
              description:
                'A unique URL or reference pointing to the source of the exposure. When `source` is `github`, a URL to the location of the exposure is returned.',
            }),
          description: z.union([
            z
              .string()
              .min(1)
              .max(250)
              .meta({ description: 'Additional details about this exposure.' }),
            z.null(),
          ]),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'RFC 3339 datetime string of when this API key exposure was found. Set automatically by Paddle.',
              examples: ['2024-10-12T07:20:50.52Z'],
            }),
        })
        .meta({ description: 'New or changed entity.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
