import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LanguagesSchema } from '../components'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .input(
      v.partial(
        v.object({
          sourceLanguage: v.picklist([
            'es',
            'en',
            'lv',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ur',
            'hi',
            'sw',
            'ro',
            'de',
            'pt',
            'ta',
            'gu',
          ]),
          targetLanguage: v.picklist([
            'es',
            'en',
            'lv',
            'nso',
            'zu',
            'ms',
            'id',
            'tn',
            'ur',
            'hi',
            'sw',
            'ro',
          ]),
        }),
      ),
    )
    .output(LanguagesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
