import { os } from '@orpc/server'
import * as z from 'zod'

export const postPaymentMethodDeleted = os
  .route({
    method: 'POST',
    path: '/payment_method.deleted',
    tags: ['Payment methods'],
    summary: 'payment_method.deleted',
    description: 'Occurs when a payment method is deleted.',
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
            .regex(/^paymtd_[a-z\d]{26}$/)
            .meta({
              description: 'Unique Paddle ID for the payment method, prefixed with `paymtd_`',
              examples: ['paymtd_01hmypstbdx6vgg6k98ntc6hz6'],
            }),
          customer_id: z
            .string()
            .regex(/^ctm_[a-z\d]{26}$/)
            .meta({
              description: 'Unique Paddle ID for the customer, prefixed with `ctm_`',
              examples: ['ctm_01gj3jd0a9mwvt5t6zszvrjx5n'],
            }),
          address_id: z
            .string()
            .regex(/^add_[a-z\d]{26}$/)
            .meta({
              description: 'Unique Paddle ID for the address, prefixed with `add_`',
              examples: ['add_01gv32pw30ctm9ycm5xykn20kk'],
            }),
          type: z
            .enum([
              'alipay',
              'apple_pay',
              'blik',
              'card',
              'google_pay',
              'kakao_pay',
              'korea_local',
              'south_korea_local_card',
              'mb_way',
              'naver_pay',
              'payco',
              'paypal',
              'pix',
              'samsung_pay',
              'upi',
              'wechat_pay',
            ])
            .meta({ description: 'Type of payment method saved.' }),
          origin: z
            .enum(['saved_during_purchase', 'subscription', 'subscription_saved_during_purchase'])
            .meta({ description: 'Describes how this payment method was saved.' }),
          saved_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'RFC 3339 datetime string of when this entity was saved. Set automatically by Paddle.',
              examples: ['2024-10-12T07:20:50.52Z'],
            }),
          updated_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
              examples: ['2024-10-13T07:20:50.52Z'],
            }),
          deletion_reason: z
            .enum(['replaced_by_newer_version', 'api'])
            .meta({ description: 'Reason why this payment method was deleted.' })
            .exactOptional(),
        })
        .meta({ description: 'New or changed entity.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
