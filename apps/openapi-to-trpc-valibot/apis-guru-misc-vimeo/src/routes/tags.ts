import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TagSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsWord: t.procedure
    .input(v.object({ word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })) }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsWordVideos: t.procedure
    .input(
      v.object({
        word: v.pipe(v.string(), v.metadata({ examples: ['awesome'] })),
        direction: v.optional(
          v.pipe(v.picklist(['asc', 'desc']), v.metadata({ examples: ['asc'] })),
        ),
        page: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
        per_page: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        sort: v.optional(v.picklist(['created_time', 'duration', 'name'])),
      }),
    )
    .output(v.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
