import { os } from '@orpc/server'
import * as v from 'valibot'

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
            v.pipe(v.string(), v.regex(/^ctkn_[a-z\d]{26}$/)),
            v.description(
              'Unique Paddle ID for this client-side token entity, prefixed with `ctkn_`.',
            ),
            v.metadata({ examples: ['ctkn_01ghbkd0frb9k95cnhwd1bxpvk'] }),
          ),
          token: v.pipe(
            v.string(),
            v.description(
              'A client-side token, prefixed with `test` or `live` depending on the environment of your account.  Pass as the `token` parameter when initializing Paddle.js to authenticate.',
            ),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
            v.description(
              'Short name of this client-side token. Typically unique and human-identifiable.',
            ),
          ),
          description: v.union([
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
              v.description(
                "Short description of this client-side token. Typically gives details about what the token is used for and where it's used.",
              ),
            ),
            v.null(),
          ]),
          status: v.pipe(
            v.picklist(['active', 'revoked']),
            v.description('Status of this client-side token.'),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
            ),
            v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
          ),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
            ),
            v.metadata({ examples: ['2024-10-13T07:20:50.52Z'] }),
          ),
          revoked_at: v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('RFC 3339 datetime string.'),
                v.metadata({ examples: ['2024-10-12T07:20:50.52Z'] }),
              ),
              v.null(),
            ]),
            v.description(
              'RFC 3339 datetime string of when this client-side token was revoked. `null` if not revoked.',
            ),
          ),
        }),
        v.description('New or changed entity.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
