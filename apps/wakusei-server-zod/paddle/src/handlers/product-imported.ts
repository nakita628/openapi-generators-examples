import { os } from '@orpc/server'
import * as z from 'zod'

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
            .regex(/^pro_[a-z\d]{26}$/)
            .meta({
              description: 'Unique Paddle ID for this product, prefixed with `pro_`.',
              examples: ['pro_01ghbkd0frb9k95cnhwd1bxpvk'],
            }),
          name: z.string().min(1).max(200).meta({ description: 'Name of this product.' }),
          description: z
            .union([z.string(), z.null()])
            .meta({ description: 'Short description for this product.' }),
          type: z.union([
            z
              .enum(['custom', 'standard'])
              .meta({
                description:
                  'Type of item. Standard items are considered part of your catalog and are shown in the Paddle dashboard.',
              }),
            z.null(),
          ]),
          tax_category: z
            .enum([
              'digital-goods',
              'ebooks',
              'implementation-services',
              'professional-services',
              'saas',
              'software-programming-services',
              'standard',
              'training-services',
              'website-hosting',
            ])
            .meta({ description: 'Product tax category.' }),
          image_url: z
            .union([
              z.url().min(1).meta({ description: 'A URL to an image.' }),
              z.null(),
              z.string().length(0),
            ])
            .meta({
              description:
                'Image for this product. Included in the checkout and on some customer documents.',
            }),
          custom_data: z
            .union([
              z
                .looseObject({})
                .refine((val) =>
                  Object.values(val).every((value) => z.any().safeParse(value).success),
                )
                .meta({
                  description: 'Your own structured key-value data.',
                  examples: [{ customer_reference_id: 'abcd1234' }],
                }),
              z.null(),
            ])
            .meta({ description: 'Your own structured key-value data.' }),
          status: z
            .enum(['active', 'archived'])
            .meta({ description: 'Whether this entity can be used in Paddle.' }),
          import_meta: z
            .union([
              z
                .object({
                  external_id: z
                    .union([
                      z
                        .string()
                        .min(1)
                        .max(200)
                        .meta({
                          description:
                            'Reference or identifier for this entity from the provider where it was imported from.',
                          examples: ['9b95b0b8-e10f-441a-862e-1936a6d818ab'],
                        }),
                      z.null(),
                    ])
                    .exactOptional(),
                  imported_from: z
                    .string()
                    .min(1)
                    .max(200)
                    .meta({
                      description:
                        'Name of the platform or provider where this entity was imported from.',
                      examples: ['paddle_classic'],
                    }),
                })
                .meta({
                  description:
                    'Import information for this entity. `null` if this entity is not imported.',
                }),
              z.null(),
            ])
            .meta({
              description:
                'Import information for this entity. `null` if this entity is not imported.',
            }),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'RFC 3339 datetime string of when this entity was created. Set automatically by Paddle.',
              examples: ['2024-10-12T07:20:50.52Z'],
            }),
          updated_at: z.union([
            z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'RFC 3339 datetime string of when this entity was updated. Set automatically by Paddle.',
                examples: ['2024-10-13T07:20:50.52Z'],
              }),
            z.null(),
          ]),
        })
        .meta({ description: 'New or changed entity.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
