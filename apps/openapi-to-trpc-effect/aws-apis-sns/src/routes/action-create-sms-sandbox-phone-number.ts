import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateSMSSandboxPhoneNumberRouter = t.router({
  getActionCreateSMSSandboxPhoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PhoneNumber: Schema.String.check(
            Schema.isPattern(/^(\+[0-9]{8,}|[0-9]{0,9})$/),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
          LanguageCode: Schema.optionalKey(
            Schema.Literals([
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
            ]).annotate({ description: 'Supported language code for sending OTP message' }),
          ),
          Action: Schema.Literal('CreateSMSSandboxPhoneNumber'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSMSSandboxPhoneNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateSMSSandboxPhoneNumber'),
          Version: Schema.Literal('2010-03-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
