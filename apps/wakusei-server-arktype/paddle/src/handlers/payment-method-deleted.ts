import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      event_id: type('string')
        .and(/^evt_[a-z\d]{26}$/)
        .describe('Unique Paddle ID for this event, prefixed with `evt_`.'),
      event_type: type
        .enumerated(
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
        )
        .describe('Type of event sent by Paddle, in the format `entity.event_type`.'),
      occurred_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('RFC 3339 datetime string of when this event occurred.'),
      notification_id: type('string')
        .and(/^ntf_[a-z\d]{26}$/)
        .describe('Unique Paddle ID for this notification, prefixed with `ntf_`.'),
      data: type({
        id: type('string')
          .and(/^paymtd_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for the payment method, prefixed with `paymtd_`'),
        customer_id: type('string')
          .and(/^ctm_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for the customer, prefixed with `ctm_`'),
        address_id: type('string')
          .and(/^add_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for the address, prefixed with `add_`'),
        type: type(
          "'alipay' | 'apple_pay' | 'blik' | 'card' | 'google_pay' | 'kakao_pay' | 'korea_local' | 'south_korea_local_card' | 'mb_way' | 'naver_pay' | 'payco' | 'paypal' | 'pix' | 'samsung_pay' | 'upi' | 'wechat_pay'",
        ).describe('Type of payment method saved.'),
        origin: type(
          "'saved_during_purchase' | 'subscription' | 'subscription_saved_during_purchase'",
        ).describe('Describes how this payment method was saved.'),
        saved_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'RFC 3339 datetime string of when this entity was saved. Set automatically by Paddle.',
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
        ),
        'deletion_reason?': type("'replaced_by_newer_version' | 'api'").describe(
          'Reason why this payment method was deleted.',
        ),
      }).describe('New or changed entity.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
