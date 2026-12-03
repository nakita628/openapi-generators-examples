import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      event_id: v.pipe(
        v.pipe(v.string(), v.regex(/^evt_[a-z\d]{26}$/)),
        v.description('Unique Paddle ID for this event, prefixed with `evt_`.'),
        v.metadata({ examples: ['evt_01gks14ge726w50ch2tmaw2a1x'] }),
      ),
      event_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Type of event sent by Paddle, in the format `entity.event_type`.'),
      ),
      occurred_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('RFC 3339 datetime string of when this event occurred.'),
        v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
      ),
      notification_id: v.pipe(
        v.pipe(v.string(), v.regex(/^ntf_[a-z\d]{26}$/)),
        v.description('Unique Paddle ID for this notification, prefixed with `ntf_`.'),
        v.metadata({ examples: ['ntf_01ghbkd0frb9k95cnhwd1bxpvk'] }),
      ),
      data: v.pipe(
        v.object({
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^apkexp_[a-z\d]{26}$/)),
            v.description(
              'Unique Paddle ID for this API key exposure entity, prefixed with `apkexp_`.',
            ),
            v.metadata({ examples: ['apkexp_01jkas9tppn3bhadwpcyag45zd'] }),
          ),
          api_key_id: v.pipe(
            v.pipe(v.string(), v.regex(/^apikey_[a-z\d]{26}$/)),
            v.description('Unique Paddle ID for this API key entity, prefixed with `apikey_`.'),
            v.metadata({ examples: ['apikey_01gm106t81w94gyjgsaqypkjkl'] }),
          ),
          risk_level: v.pipe(
            v.picklist(['high', 'low']),
            v.description('Risk level of this exposure.'),
          ),
          action_taken: v.pipe(
            v.picklist(['revoked', 'none']),
            v.description('Action performed by Paddle as a result of this exposure.'),
          ),
          source: v.pipe(v.literal('github'), v.description('Source of this exposure.')),
          reference: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description(
              'A unique URL or reference pointing to the source of the exposure. When `source` is `github`, a URL to the location of the exposure is returned.',
            ),
          ),
          description: v.union([
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
              v.description('Additional details about this exposure.'),
            ),
            v.null(),
          ]),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'RFC 3339 datetime string of when this API key exposure was found. Set automatically by Paddle.',
            ),
            v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
          ),
        }),
        v.description('New or changed entity.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
