import { os } from '@orpc/server'
import * as v from 'valibot'

export const postProductImported = os
  .route({
    method: 'POST',
    path: '/product.imported',
    tags: ['Products'],
    summary: 'product.imported',
    description:
      'Occurs when a product is imported.\n\n`updated_at` may be `null` in events that occurred before this field was added to product entities.',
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
            v.pipe(v.string(), v.regex(/^pro_[a-z\d]{26}$/)),
            v.description('Unique Paddle ID for this product, prefixed with `pro_`.'),
            v.metadata({ examples: ['pro_01ghbkd0frb9k95cnhwd1bxpvk'] }),
          ),
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            v.description('Name of this product.'),
          ),
          description: v.pipe(
            v.union([v.string(), v.null()]),
            v.description('Short description for this product.'),
          ),
          type: v.union([
            v.pipe(
              v.picklist(['custom', 'standard']),
              v.description(
                'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
              ),
            ),
            v.null(),
          ]),
          tax_category: v.pipe(
            v.picklist([
              'digital-goods',
              'ebooks',
              'implementation-services',
              'professional-services',
              'saas',
              'software-programming-services',
              'standard',
              'training-services',
              'website-hosting',
            ]),
            v.description('Product tax category.'),
          ),
          image_url: v.pipe(
            v.union([
              v.pipe(
                v.pipe(v.string(), v.url(), v.minCodePoints(1)),
                v.description('A URL to an image.'),
              ),
              v.null(),
              v.pipe(v.string(), v.codePoints(0)),
            ]),
            v.description(
              'Image for this product. Included in the checkout and on some customer documents.',
            ),
          ),
          custom_data: v.pipe(
            v.union([
              v.pipe(
                v.pipe(
                  v.partial(v.looseObject({})),
                  v.check((input) =>
                    Object.values(input).every((value) => v.safeParse(v.any(), value).success),
                  ),
                ),
                v.description('Your own structured key-value data.'),
                v.metadata({ examples: [{ customer_reference_id: 'abcd1234' }] }),
              ),
              v.null(),
            ]),
            v.description('Your own structured key-value data.'),
          ),
          status: v.pipe(
            v.picklist(['active', 'archived']),
            v.description('Whether this entity can be used in Paddle.'),
          ),
          import_meta: v.pipe(
            v.union([
              v.pipe(
                v.object({
                  external_id: v.optional(
                    v.union([
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                        v.description(
                          'Reference or identifier for this entity from the provider where it was imported from.',
                        ),
                        v.metadata({ examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'] }),
                      ),
                      v.null(),
                    ]),
                  ),
                  imported_from: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
                    v.description(
                      'Name of the platform or provider where this entity was imported from.',
                    ),
                    v.metadata({ examples: ['paddle_classic'] }),
                  ),
                }),
                v.description(
                  'Import information for this entity. `null` if this entity is not imported.',
                ),
              ),
              v.null(),
            ]),
            v.description(
              'Import information for this entity. `null` if this entity is not imported.',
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
          updated_at: v.union([
            v.pipe(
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
            v.null(),
          ]),
        }),
        v.description('New or changed entity.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
