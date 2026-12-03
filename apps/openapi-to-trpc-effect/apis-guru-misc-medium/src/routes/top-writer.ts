import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const topWriterRouter = t.router({
  getTopWriterTopicSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic_slug: Schema.String.annotate({ jsonSchemaExamples: ['relationships'] }),
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          top_writers: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['1985b61817c3'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
