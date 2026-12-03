import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OcrResultSchema } from '../components'

const t = initTRPC.create()

export const ocrRouter = t.router({
  postOcr: t.procedure
    .input(
      v.object({
        detectOrientation: v.optional(v.boolean(), true),
        language: v.optional(
          v.picklist([
            'unk',
            'zh-Hans',
            'zh-Hant',
            'cs',
            'da',
            'nl',
            'en',
            'fi',
            'fr',
            'de',
            'el',
            'hu',
            'it',
            'ja',
            'ko',
            'nb',
            'pl',
            'pt',
            'ru',
            'es',
            'sv',
            'tr',
            'ar',
            'ro',
            'sr-Cyrl',
            'sr-Latn',
            'sk',
          ]),
          'unk',
        ),
        url: v.pipe(v.string(), v.description('Publicly reachable URL of an image.')),
      }),
    )
    .output(OcrResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
