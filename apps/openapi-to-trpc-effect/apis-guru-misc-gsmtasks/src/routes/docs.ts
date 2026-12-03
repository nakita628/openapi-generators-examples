import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'yaml'])),
          lang: Schema.optionalKey(
            Schema.Literals([
              'de',
              'en',
              'es',
              'et',
              'fi',
              'fr',
              'it',
              'lt',
              'lv',
              'pl',
              'ru',
              'sv',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
