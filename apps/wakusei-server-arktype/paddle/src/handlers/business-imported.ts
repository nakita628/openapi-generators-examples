import { os } from '@orpc/server'
import { type } from 'arktype'

export const postBusinessImported = os
  .route({
    method: 'POST',
    path: '/business.imported',
    tags: ['Businesses'],
    summary: 'business.imported',
    description: 'Occurs when an business is imported.',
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
          .and(/^biz_[a-z\d]{26}$/)
          .describe('Unique Paddle ID for this business entity, prefixed with `biz_`.'),
        customer_id: type('string')
          .and(/^ctm_[a-z\d]{26}$/)
          .describe('The ID of the customer this business belongs to.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Full name.'),
        company_number: type('string | null').describe('Company number for this business.'),
        tax_identifier: type('string | null').describe('Tax or VAT Number for this business.'),
        status: type("'active' | 'archived'").describe(
          'Whether this entity can be used in Paddle.',
        ),
        contacts: type(
          type({
            name: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe('Full name of this contact.'),
            email: type('string.email')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters'),
              )
              .describe('Email address for this contact.'),
          }),
        ).array(),
        custom_data: type(
          type({})
            .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
            .describe('Your own structured key-value data.'),
        )
          .or('null')
          .describe('Your own structured key-value data.'),
        import_meta: type(
          type({
            'external_id?': type(
              type('string')
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
                )
                .describe(
                  'Reference or identifier for this entity from the provider where it was imported from.',
                ),
            ).or('null'),
            imported_from: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              )
              .describe('Name of the platform or provider where this entity was imported from.'),
          }).describe('Import information for this entity. `null` if this entity is not imported.'),
        ).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
        ),
      }).describe('New or changed entity.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
