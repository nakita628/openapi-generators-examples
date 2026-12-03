import { os } from '@orpc/server'
import * as v from 'valibot'

export const postApiKeyExpiring = os
  .route({
    method: 'POST',
    path: '/api_key.expiring',
    tags: ['API keys'],
    summary: 'api_key.expiring',
    description: 'Occurs when an API key expires in 7 days.',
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
            v.pipe(v.string(), v.regex(/^apikey_[a-z\d]{26}$/)),
            v.description('Unique Paddle ID for this API key entity, prefixed with `apikey_`.'),
            v.metadata({ examples: ['apikey_01ghbkd0frb9k95cnhwd1bxpvk'] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150)),
            v.description('Short name of this API key. Typically unique and human-identifiable.'),
          ),
          description: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
                v.description(
                  "Short description of this API key. Typically gives details about what the API key is used for and where it's used.",
                ),
              ),
              v.null(),
            ]),
            v.description(
              "Short description of this API key. Typically gives details about what the API key is used for and where it's used.",
            ),
          ),
          key: v.pipe(
            v.pipe(v.string(), v.regex(/^[a-z\d_:]*\*\*\*\*$/)),
            v.description(
              'An obfuscated version of this API key, prefixed with `pdl_` and containing `_apikey_ `.',
            ),
          ),
          status: v.pipe(
            v.picklist(['active', 'expired', 'revoked']),
            v.description('Status of this API key.'),
          ),
          permissions: v.pipe(
            v.array(
              v.picklist([
                'account.read',
                'account.write',
                'address.read',
                'address.write',
                'adjustment.read',
                'adjustment.write',
                'balance_currency.read',
                'balance_currency.write',
                'business.read',
                'business.write',
                'checkout_domain.read',
                'checkout_domain.write',
                'checkout_settings.read',
                'checkout_settings.write',
                'client_token.read',
                'client_token.write',
                'currency_conversion.read',
                'currency_conversion.write',
                'customer.read',
                'customer.write',
                'customer_auth_token.write',
                'customer_portal_session.write',
                'discount.read',
                'discount.write',
                'metrics.read',
                'notification.read',
                'notification.write',
                'notification_setting.read',
                'notification_setting.write',
                'notification_simulation.read',
                'notification_simulation.write',
                'payment_method.read',
                'payment_method.write',
                'price.read',
                'price.write',
                'product.read',
                'product.write',
                'report.read',
                'report.write',
                'statement_descriptor.read',
                'statement_descriptor.write',
                'subscription.read',
                'subscription.write',
                'subscription_history.read',
                'tax_settings.read',
                'tax_settings.write',
                'transaction.read',
                'transaction.write',
                'verification.read',
              ]),
            ),
            v.description(
              'Permissions assigned to this API key. Determines what actions the API key can perform.',
            ),
          ),
          exposed_at: v.pipe(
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
              'RFC 3339 datetime string of when this API key was first exposed. `null` if never exposed.',
            ),
          ),
          expires_at: v.pipe(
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
            v.description('RFC 3339 datetime string of when this API key expires.'),
          ),
          rotatable: v.pipe(
            v.union([v.boolean(), v.null()]),
            v.description(
              'Whether this API key can be rotated. `null` for events that occurred before this field was introduced.',
            ),
          ),
          last_used_at: v.pipe(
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
              'RFC 3339 datetime string of when this API key was last used (accurate to within 1 hour). `null` if never used.',
            ),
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
        }),
        v.description('New or changed entity.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
