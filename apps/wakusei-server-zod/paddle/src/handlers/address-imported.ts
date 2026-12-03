import { os } from '@orpc/server'
import * as z from 'zod'

export const postAddressImported = os
  .route({
    method: 'POST',
    path: '/address.imported',
    tags: ['Addresses'],
    summary: 'address.imported',
    description: 'Occurs when an address is imported.',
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
            .regex(/^add_[a-z\d]{26}$/)
            .meta({
              description: 'Unique Paddle ID for this address entity, prefixed with `add_`.',
              examples: ['add_01ghbm9egqcxtz4ap4dfg8dtaf'],
            }),
          customer_id: z
            .string()
            .regex(/^ctm_[a-z\d]{26}$/)
            .meta({
              description: 'The ID of the customer this address belongs to.',
              examples: ['ctm_01ghbm8g2qxsjp07p5ywsy61cs'],
            }),
          description: z
            .union([
              z
                .string()
                .max(1024)
                .meta({
                  description: 'Memorable description for this address.',
                  examples: ['Paddle.com'],
                }),
              z.null(),
            ])
            .meta({ examples: ['Paddle HQ'] }),
          first_line: z
            .union([
              z
                .string()
                .max(1024)
                .meta({
                  description: 'First line of this address.',
                  examples: ['3811 Ditmars Blvd'],
                }),
              z.null(),
            ])
            .meta({ examples: ['30 Old Bailey'] }),
          second_line: z.union([
            z.string().max(1024).meta({ description: 'Second line of this address.' }),
            z.null(),
          ]),
          city: z
            .union([
              z
                .string()
                .max(200)
                .meta({ description: 'City of this address.', examples: ['Astoria'] }),
              z.null(),
            ])
            .meta({ examples: ['London'] }),
          postal_code: z
            .union([
              z
                .string()
                .max(200)
                .meta({
                  description: 'ZIP or postal code of this address. Required for some countries.',
                  examples: ['11105-1803'],
                }),
              z.null(),
            ])
            .meta({ examples: ['EC4M 7AU'] }),
          region: z
            .union([
              z
                .string()
                .max(200)
                .meta({
                  description: 'State, county, or region of this address.',
                  examples: ['NY'],
                }),
              z.null(),
            ])
            .meta({ examples: ['City of London'] }),
          country_code: z
            .xor([
              z
                .enum([
                  'AD',
                  'AE',
                  'AG',
                  'AI',
                  'AL',
                  'AM',
                  'AO',
                  'AR',
                  'AS',
                  'AT',
                  'AU',
                  'AW',
                  'AX',
                  'AZ',
                  'BA',
                  'BB',
                  'BD',
                  'BE',
                  'BF',
                  'BG',
                  'BH',
                  'BI',
                  'BJ',
                  'BL',
                  'BM',
                  'BN',
                  'BO',
                  'BQ',
                  'BR',
                  'BS',
                  'BT',
                  'BV',
                  'BW',
                  'BZ',
                  'CA',
                  'CC',
                  'CG',
                  'CH',
                  'CI',
                  'CK',
                  'CL',
                  'CM',
                  'CN',
                  'CO',
                  'CR',
                  'CV',
                  'CW',
                  'CX',
                  'CY',
                  'CZ',
                  'DE',
                  'DJ',
                  'DK',
                  'DM',
                  'DO',
                  'DZ',
                  'EC',
                  'EE',
                  'EG',
                  'EH',
                  'ER',
                  'ES',
                  'ET',
                  'FI',
                  'FJ',
                  'FK',
                  'FM',
                  'FO',
                  'FR',
                  'GA',
                  'GB',
                  'GD',
                  'GE',
                  'GF',
                  'GG',
                  'GH',
                  'GI',
                  'GL',
                  'GM',
                  'GN',
                  'GP',
                  'GQ',
                  'GR',
                  'GS',
                  'GT',
                  'GU',
                  'GW',
                  'GY',
                  'HK',
                  'HM',
                  'HN',
                  'HR',
                  'HU',
                  'ID',
                  'IE',
                  'IL',
                  'IM',
                  'IN',
                  'IO',
                  'IQ',
                  'IS',
                  'IT',
                  'JE',
                  'JM',
                  'JO',
                  'JP',
                  'KE',
                  'KG',
                  'KH',
                  'KI',
                  'KM',
                  'KN',
                  'KR',
                  'KW',
                  'KY',
                  'KZ',
                  'LA',
                  'LB',
                  'LC',
                  'LI',
                  'LK',
                  'LR',
                  'LS',
                  'LT',
                  'LU',
                  'LV',
                  'MA',
                  'MC',
                  'MD',
                  'ME',
                  'MF',
                  'MG',
                  'MH',
                  'MK',
                  'MN',
                  'MO',
                  'MP',
                  'MQ',
                  'MR',
                  'MS',
                  'MT',
                  'MU',
                  'MV',
                  'MW',
                  'MX',
                  'MY',
                  'MZ',
                  'NA',
                  'NC',
                  'NE',
                  'NF',
                  'NG',
                  'NL',
                  'NO',
                  'NP',
                  'NR',
                  'NU',
                  'NZ',
                  'OM',
                  'PA',
                  'PE',
                  'PF',
                  'PG',
                  'PH',
                  'PK',
                  'PL',
                  'PM',
                  'PN',
                  'PR',
                  'PS',
                  'PT',
                  'PW',
                  'PY',
                  'QA',
                  'RE',
                  'RO',
                  'RS',
                  'RW',
                  'SA',
                  'SB',
                  'SC',
                  'SE',
                  'SG',
                  'SH',
                  'SI',
                  'SJ',
                  'SK',
                  'SL',
                  'SM',
                  'SN',
                  'SR',
                  'ST',
                  'SV',
                  'SX',
                  'SZ',
                  'TC',
                  'TD',
                  'TF',
                  'TG',
                  'TH',
                  'TJ',
                  'TK',
                  'TL',
                  'TM',
                  'TN',
                  'TO',
                  'TR',
                  'TT',
                  'TV',
                  'TW',
                  'TZ',
                  'UA',
                  'UG',
                  'UM',
                  'US',
                  'UY',
                  'UZ',
                  'VA',
                  'VC',
                  'VG',
                  'VI',
                  'VN',
                  'VU',
                  'WF',
                  'WS',
                  'XK',
                  'YT',
                  'ZA',
                  'ZM',
                ])
                .meta({
                  description:
                    "Two-letter code for a country that Paddle supports sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                }),
              z
                .enum([
                  'AF',
                  'AQ',
                  'AN',
                  'BY',
                  'CD',
                  'CF',
                  'CU',
                  'CS',
                  'HT',
                  'IR',
                  'KP',
                  'LY',
                  'ML',
                  'MM',
                  'NI',
                  'RU',
                  'SO',
                  'SS',
                  'SD',
                  'SY',
                  'VE',
                  'YE',
                  'ZW',
                ])
                .meta({
                  description:
                    "Two-letter code for a country that Paddle doesn't support sales to. Typically an ISO 3166-1 alpha-2 code, though Paddle uses a small number of codes that ISO doesn't currently assign.",
                }),
            ])
            .meta({ examples: ['GB'] }),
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
