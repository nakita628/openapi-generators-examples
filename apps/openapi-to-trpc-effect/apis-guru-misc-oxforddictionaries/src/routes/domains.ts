import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsSourceDomainsLanguageTargetDomainsLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_domains_language: Schema.Literals(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
          target_domains_language: Schema.Literals([
            'es',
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
  getDomainsSourceLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_language: Schema.Literals([
            'en',
            'es',
            'nso',
            'zu',
            'hi',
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
})
