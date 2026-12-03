import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShopperIdSchema,
  ShopperSchema,
  ShopperStatusSchema,
  SubaccountCreateSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1ShoppersSubaccount: t.procedure
    .input(SubaccountCreateSchema)
    .output(ShopperIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShoppersShopperId: t.procedure
    .input(
      z.object({
        shopperId: z.string(),
        includes: z.array(z.literal('customerId')).exactOptional(),
      }),
    )
    .output(ShopperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ShoppersShopperId: t.procedure
    .input(
      z.object({
        shopperId: z.string(),
        email: z.email().exactOptional(),
        externalId: z.int().exactOptional(),
        marketId: z
          .enum([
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
          ])
          .exactOptional(),
        nameFirst: z.string().exactOptional(),
        nameLast: z.string().exactOptional(),
      }),
    )
    .output(ShopperIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ShoppersShopperId: t.procedure
    .input(z.object({ shopperId: z.string().max(10), auditClientIp: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ShoppersShopperIdFactorsPassword: t.procedure
    .input(
      z.object({
        shopperId: z.string(),
        secret: z
          .string()
          .meta({
            description: "The secret value used to set a subaccount's password",
            examples: ['P@55w0rd+'],
          })
          .exactOptional(),
      }),
    )
    .output(ShopperIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ShoppersShopperIdStatus: t.procedure
    .input(z.object({ shopperId: z.string().max(10), auditClientIp: z.string() }))
    .output(ShopperStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
