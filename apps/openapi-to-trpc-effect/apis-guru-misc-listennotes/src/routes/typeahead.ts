import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TypeaheadResponseSchema } from '../components'

const t = initTRPC.create()

export const typeaheadRouter = t.router({
  getTypeahead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.annotate({ jsonSchemaExamples: ['star wars'] }),
          show_podcasts: Schema.Literals([0, 1])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          show_genres: Schema.Literals([0, 1])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [1] }),
          safe_mode: Schema.Literals([0, 1])
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({ jsonSchemaExamples: [0] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypeaheadResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
