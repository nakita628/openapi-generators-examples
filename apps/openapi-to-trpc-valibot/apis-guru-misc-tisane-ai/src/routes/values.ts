import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const valuesRouter = t.router({
  getValues: t.procedure
    .input(
      v.partial(
        v.object({
          language: v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['{Grammar/Style/Semantics}'] })),
          description: v.pipe(v.string(), v.metadata({ examples: ['{feature_list_name}'] })),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
