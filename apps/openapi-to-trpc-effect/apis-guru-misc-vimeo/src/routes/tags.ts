import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TagSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsWord: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsWordVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          word: Schema.String.annotate({ jsonSchemaExamples: ['awesome'] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(Schema.Literals(['created_time', 'duration', 'name'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
