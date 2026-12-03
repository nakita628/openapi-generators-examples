import { os } from '@orpc/server'
import * as z from 'zod'

export const postClientTokenCreated = os
  .route({
    method: 'POST',
    path: '/client_token.created',
    tags: ['Client tokens'],
    summary: 'client_token.created',
    description: 'Occurs when a client-side token is created.',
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
            .regex(/^ctkn_[a-z\d]{26}$/)
            .meta({
              description:
                'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`.',
              examples: ['ctkn_01ghbkd0frb9k95cnhwd1bxpvk'],
            }),
          token: z
            .string()
            .meta({
              description:
                'A client-side token, prefixed with `test` or `live` depending on the environment of your account.  Pass as the `token` parameter when initializing Paddle.js to authenticate.',
            }),
          name: z
            .string()
            .min(1)
            .max(150)
            .meta({
              description:
                'Short name of this client-side token. Typically unique and human-identifiable.',
            }),
          description: z.union([
            z
              .string()
              .min(1)
              .max(500)
              .meta({
                description:
                  "Short description of this client-side token. Typically gives details about what the token is used for and where it's used.",
              }),
            z.null(),
          ]),
          status: z
            .enum(['active', 'revoked'])
            .meta({ description: 'Status of this client-side token.' }),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
              examples: ['2024-10-12T07:20:50.52Z'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
              examples: ['2024-10-13T07:20:50.52Z'],
            }),
          revoked_at: z
            .union([
              z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'RFC 3339 datetime string.',
                  examples: ['2024-10-12T07:20:50.52Z'],
                }),
              z.null(),
            ])
            .meta({
              description:
                'RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.',
            }),
        })
        .meta({ description: 'New or changed entity.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
