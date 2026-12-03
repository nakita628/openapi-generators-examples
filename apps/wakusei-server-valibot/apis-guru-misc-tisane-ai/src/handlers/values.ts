import { os } from '@orpc/server'
import * as v from 'valibot'

export const getValues = os
  .route({
    method: 'GET',
    path: '/values',
    tags: ['Language Model Direct Access'],
    summary: 'List feature values',
    description:
      'Lists feature values for a particular category of features. This allows obtaining all the values such as entity types, subtypes, abuse types and tags, and more.\n\nReturns the values as a JSON array of strings.',
    successDescription: 'List entity subtypes',
  })
  .input(
    v.object({
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] }))),
      type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{Grammar/Style/Semantics}'] }))),
      description: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['{feature_list_name}'] })),
      ),
    }),
  )
  .output(
    v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: ['ada'] }))),
      v.metadata({
        examples: [
          [
            'ada',
            'american_express',
            'authorities',
            'bcg',
            'bitcoin',
            'dash',
            'diners_club',
            'darknet',
            'discovery',
            'ethereum',
            'extremist',
            'facebook',
            'fictional_character',
            'hexadecimal',
            'http',
            'iban',
            'important_person',
            'instagram',
            'intelligence_agency',
            'jcb',
            'law_enforcement_agency',
            'litecoin',
            'mastercard',
            'md5',
            'media',
            'monero',
            'monero_payment_id',
            'maestro',
            'ordinal',
            'piracy',
            'pnr',
            'sha-1',
            'spiritual_being',
            'tor',
            'twitter',
            'unix',
            'unionpay',
            'v4',
            'v6',
            'visa',
            'weibo',
            'windows',
            'zcash',
          ],
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
