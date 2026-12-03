import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CategorySchema, ChannelSchema, GroupSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      v.partial(
        v.object({
          direction: v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
          page: v.pipe(v.number(), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.number(), v.metadata({ examples: [10] })),
          sort: v.picklist(['last_video_featured_time', 'name']),
        }),
      ),
    )
    .output(v.array(CategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategory: t.procedure
    .input(v.object({ category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })) }))
    .output(CategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryChannels: t.procedure
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'followers', 'videos'])),
      }),
    )
    .output(v.array(ChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryGroups: t.procedure
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(v.picklist(['alphabetical', 'date', 'members', 'videos'])),
      }),
    )
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryVideos: t.procedure
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        filter: v.optional(v.picklist(['conditional_featured', 'embeddable'])),
        filter_embeddable: v.optional(v.pipe(v.boolean(), v.metadata({ examples: ['true'] }))),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Stop motion'] }))),
        sort: v.optional(
          v.picklist([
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
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategoryVideosVideoId: t.procedure
    .input(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['animation'] })),
        video_id: v.pipe(v.number(), v.metadata({ examples: [273576296] })),
      }),
    )
    .output(VideoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
