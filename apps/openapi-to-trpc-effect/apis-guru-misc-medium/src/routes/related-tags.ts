import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const relatedTagsRouter = t.router({
  getRelatedTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tag: Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          given_tag: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }),
          ),
          related_tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['cryptocurrency'] })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
