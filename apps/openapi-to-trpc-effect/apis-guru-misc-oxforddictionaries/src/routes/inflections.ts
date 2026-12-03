import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { LemmatronSchema } from '../components'

const t = initTRPC.create()

export const inflectionsRouter = t.router({
  getInflectionsSourceLangWordIdFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source_lang: Schema.Literals(['en', 'es', 'hi', 'nso', 'tn', 'zu', 'de', 'pt']),
          filters: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('grammaticalFeatures=singular,past;lexicalCategory=noun'),
            ),
          ),
          word_id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('swimming'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LemmatronSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
