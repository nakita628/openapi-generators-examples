import { os } from '@orpc/server'
import * as z from 'zod'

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
            .regex(/^biz_[a-z\d]{26}$/)
            .meta({
              description: 'Unique Paddle ID for this business entity, prefixed with `biz_`.',
              examples: ['biz_01ghbmaszjgjd47g5f3d9vw7hg'],
            }),
          customer_id: z
            .string()
            .regex(/^ctm_[a-z\d]{26}$/)
            .meta({
              description: 'The ID of the customer this business belongs to.',
              examples: ['ctm_01ghbm8g2qxsjp07p5ywsy61cs'],
            }),
          name: z
            .string()
            .min(1)
            .max(1024)
            .meta({ description: 'Full name.', examples: ['Paddle.com Market Limited'] }),
          company_number: z
            .union([z.string(), z.null()])
            .meta({ description: 'Company number for this business.', examples: ['08172165'] }),
          tax_identifier: z
            .union([z.string(), z.null()])
            .meta({
              description: 'Tax or VAT Number for this business.',
              examples: ['ABC0123456789'],
            }),
          status: z
            .enum(['active', 'archived'])
            .meta({ description: 'Whether this entity can be used in Paddle.' }),
          contacts: z.array(
            z.object({
              name: z.string().max(1024).meta({ description: 'Full name of this contact.' }),
              email: z
                .email()
                .min(1)
                .max(320)
                .meta({
                  description: 'Email address for this contact.',
                  examples: ['test@paddle.com'],
                }),
            }),
          ),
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
          import_meta: z.union([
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
          ]),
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
        })
        .meta({ description: 'New or changed entity.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
