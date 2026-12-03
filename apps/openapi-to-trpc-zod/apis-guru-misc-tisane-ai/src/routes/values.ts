import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const valuesRouter = t.router({
  getValues: t.procedure
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['{language_code}'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['{Grammar/Style/Semantics}'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ examples: ['{feature_list_name}'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(z.string().meta({ examples: ['ada'] }))
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
