import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ShopperIdSchema,
  ShopperSchema,
  ShopperStatusSchema,
  SubaccountCreateSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ShoppersSubaccount: t.procedure
    .input(Schema.toStandardSchemaV1(SubaccountCreateSchema))
    .output(Schema.toStandardSchemaV1(ShopperIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShoppersShopperId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperId: Schema.String,
          includes: Schema.optionalKey(Schema.Array(Schema.Literal('customerId'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShopperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShoppersShopperId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperId: Schema.String,
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          externalId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          marketId: Schema.optionalKey(
            Schema.Literals([
              'da-DK',
              'de-AT',
              'de-CH',
              'de-DE',
              'el-GR',
              'en-AE',
              'en-AU',
              'en-CA',
              'en-GB',
              'en-HK',
              'en-IE',
              'en-IL',
              'en-IN',
              'en-MY',
              'en-NZ',
              'en-PH',
              'en-PK',
              'en-SG',
              'en-US',
              'en-ZA',
              'es-AR',
              'es-CL',
              'es-CO',
              'es-ES',
              'es-MX',
              'es-PE',
              'es-US',
              'es-VE',
              'fi-FI',
              'fr-BE',
              'fr-CA',
              'fr-CH',
              'fr-FR',
              'hi-IN',
              'id-ID',
              'it-CH',
              'it-IT',
              'ja-JP',
              'ko-KR',
              'mr-IN',
              'nb-NO',
              'nl-BE',
              'nl-NL',
              'pl-PL',
              'pt-BR',
              'pt-PT',
              'ru-RU',
              'sv-SE',
              'ta-IN',
              'th-TH',
              'tr-TR',
              'uk-UA',
              'vi-VN',
              'zh-HK',
              'zh-SG',
              'zh-TW',
            ]),
          ),
          nameFirst: Schema.optionalKey(Schema.String),
          nameLast: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShopperIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShoppersShopperId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
          auditClientIp: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShoppersShopperIdFactorsPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperId: Schema.String,
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description: "The secret value used to set a subaccount's password",
              jsonSchemaExamples: ['P@55w0rd+'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShopperIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShoppersShopperIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shopperId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 10, {
              expected: 'a string of at most 10 characters',
            }),
          ),
          auditClientIp: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShopperStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
