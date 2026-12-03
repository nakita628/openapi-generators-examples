import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OcrResultSchema } from '../components'

const t = initTRPC.create()

export const ocrRouter = t.router({
  postOcr: t.procedure
    .input(
      z.object({
        detectOrientation: z.boolean().default(true),
        language: z
          .enum([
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
          ])
          .default('unk')
          .exactOptional(),
        url: z.string().meta({ description: 'Publicly reachable URL of an image.' }),
      }),
    )
    .output(OcrResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
