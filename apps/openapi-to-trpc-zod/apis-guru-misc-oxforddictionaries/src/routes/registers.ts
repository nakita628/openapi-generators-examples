import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UtilityLabelsSchema } from '../components'

const t = initTRPC.create()

export const registersRouter = t.router({
  getRegistersSourceLanguage: t.procedure
    .input(
      z.object({
        source_language: z.enum([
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
    )
    .output(UtilityLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistersSourceRegisterLanguageTargetRegisterLanguage: t.procedure
    .input(
      z.object({
        source_register_language: z.enum(['en', 'es', 'ms', 'id', 'ur', 'de', 'pt']),
        target_register_language: z.enum([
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
    )
    .output(UtilityLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
