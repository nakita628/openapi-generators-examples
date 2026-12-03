import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OcrResultSchema } from '../components'

const t = initTRPC.create()

export const ocrRouter = t.router({
  postOcr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detectOrientation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          language: Schema.Literals([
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
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('unk'))),
          url: Schema.String.annotate({ description: 'Publicly reachable URL of an image.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OcrResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
