import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateSMSSandboxPhoneNumberRouter = t.router({
  getActionCreateSMSSandboxPhoneNumber: t.procedure
    .input(
      z.object({
        PhoneNumber: z
          .string()
          .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .max(20),
        LanguageCode: z
          .enum([
            'en-US',
            'en-GB',
            'es-419',
            'es-ES',
            'de-DE',
            'fr-CA',
            'fr-FR',
            'it-IT',
            'ja-JP',
            'pt-BR',
            'kr-KR',
            'zh-CN',
            'zh-TW',
          ])
          .meta({ description: 'Supported language code for sending OTP message' })
          .exactOptional(),
        Action: z.literal('CreateSMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSMSSandboxPhoneNumber: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateSMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
