import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.String,
          ip: Schema.String.annotate({ jsonSchemaExamples: ['8.8.8.8'] }),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          lang: Schema.optionalKey(
            Schema.Literals([
              'ar',
              'cs',
              'da',
              'de',
              'en',
              'es',
              'et',
              'fi',
              'fr',
              'ga',
              'it',
              'ja',
              'ko',
              'ms',
              'nl',
              'pt',
              'ru',
              'sv',
              'tr',
              'vi',
              'zh-cn',
              'zh-tw',
            ]),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
