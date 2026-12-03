import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsWord: t.procedure
    .input(z.object({ word: z.string().meta({ examples: ['awesome'] }) }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsWordVideos: t.procedure
    .input(
      z.object({
        word: z.string().meta({ examples: ['awesome'] }),
        direction: z
          .enum(['asc', 'desc'])
          .meta({ examples: ['asc'] })
          .exactOptional(),
        page: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        sort: z.enum(['created_time', 'duration', 'name']).exactOptional(),
      }),
    )
    .output(z.array(VideoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
