import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const latestpostsRouter = t.router({
  getLatestpostsTopicSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic_slug: Schema.String.annotate({ jsonSchemaExamples: ['artificial-intelligence'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latestposts: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['67fa62fc1971'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
