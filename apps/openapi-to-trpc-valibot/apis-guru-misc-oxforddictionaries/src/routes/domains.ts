import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsSourceDomainsLanguageTargetDomainsLanguage: t.procedure
    .input(
      v.object({
        source_domains_language: v.picklist(['en', 'es', 'nso', 'zu', 'ur', 'de', 'pt']),
        target_domains_language: v.picklist([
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
    )
    .output(UtilityLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsSourceLanguage: t.procedure
    .input(
      v.object({
        source_language: v.picklist([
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
    )
    .output(UtilityLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
