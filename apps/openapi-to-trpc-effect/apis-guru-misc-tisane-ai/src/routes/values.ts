import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const valuesRouter = t.router({
  getValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{language_code}'] }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{Grammar/Style/Semantics}'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{feature_list_name}'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['ada'] })).annotate({
          jsonSchemaExamples: [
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
