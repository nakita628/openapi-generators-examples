import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String.annotate({ description: 'Model-ready rendering of the results' }),
          results: Schema.Array(
            Schema.Struct({
              url: Schema.String,
              title: Schema.String,
              score: Schema.Number.check(Schema.isInt()),
              snippets: Schema.Array(Schema.String),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocsPage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ url: Schema.String, section: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String, source_url: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
