import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BookSchema, SentenceSchema } from '../components'

const t = initTRPC.create()

export const booksRouter = t.router({
  getBooks: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(BookSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBooksIdSentences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(SentenceSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
