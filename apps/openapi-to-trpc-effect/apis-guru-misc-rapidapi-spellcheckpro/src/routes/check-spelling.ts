import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const checkSpellingRouter = t.router({
  postCheckSpelling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lang_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ru'] })),
          text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Добрый вее!'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
