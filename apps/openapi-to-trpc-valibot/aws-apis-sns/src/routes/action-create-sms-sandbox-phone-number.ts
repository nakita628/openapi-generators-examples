import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateSMSSandboxPhoneNumberRouter = t.router({
  getActionCreateSMSSandboxPhoneNumber: t.procedure
    .input(
      v.object({
        PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
        LanguageCode: v.optional(
          v.pipe(
            v.picklist([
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
            ]),
            v.description('Supported language code for sending OTP message'),
          ),
        ),
        Action: v.literal('CreateSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSMSSandboxPhoneNumber: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
