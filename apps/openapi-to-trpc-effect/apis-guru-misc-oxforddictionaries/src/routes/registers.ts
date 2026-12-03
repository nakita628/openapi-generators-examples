import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const registersRouter = t.router({
  getRegistersSourceLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.Literals([
            'en',
            'es',
            'hi',
            'id',
            'lv',
            'ms',
            'sw',
            'ur',
            'de',
            'pt',
            'ta',
            'gu',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UtilityLabelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistersSourceRegisterLanguageTargetRegisterLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_register_language: Schema.Literals(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
          target_register_language: Schema.Literals([
            'es',
            'en',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ro',
            'de',
            'pt',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UtilityLabelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
