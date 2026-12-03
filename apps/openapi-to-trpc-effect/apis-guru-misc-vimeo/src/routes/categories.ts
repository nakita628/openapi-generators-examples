import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CategorySchema, ChannelSchema, GroupSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          sort: Schema.optionalKey(Schema.Literals(['last_video_featured_time', 'name'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CategorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['alphabetical', 'date', 'followers', 'videos']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(Schema.Literals(['alphabetical', 'date', 'members', 'videos'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryVideos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          direction: Schema.optionalKey(
            Schema.Literals(['asc', 'desc']).annotate({ jsonSchemaExamples: ['asc'] }),
          ),
          filter: Schema.optionalKey(Schema.Literals(['conditional_featured', 'embeddable'])),
          filter_embeddable: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          per_page: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [10] })),
          query: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Stop motion'] }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'alphabetical',
              'comments',
              'date',
              'duration',
              'featured',
              'likes',
              'plays',
              'relevant',
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(VideoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryVideosVideoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.annotate({ jsonSchemaExamples: ['animation'] }),
          video_id: Schema.Number.annotate({ jsonSchemaExamples: [273576296] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
