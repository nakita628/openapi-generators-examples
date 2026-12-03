import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      z.object({
        q: z.string().meta({ examples: ['star wars'] }),
        sort_by_date: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        type: z
          .enum(['episode', 'podcast', 'curated'])
          .default('episode')
          .meta({ examples: ['episode'] })
          .exactOptional(),
        offset: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        len_min: z
          .int()
          .default(0)
          .meta({ examples: [10] })
          .exactOptional(),
        len_max: z
          .int()
          .meta({ examples: [30] })
          .exactOptional(),
        episode_count_min: z.int().exactOptional(),
        episode_count_max: z.int().exactOptional(),
        update_freq_min: z.int().exactOptional(),
        update_freq_max: z.int().exactOptional(),
        genre_ids: z
          .string()
          .meta({ examples: ['68,82'] })
          .exactOptional(),
        published_before: z
          .int()
          .meta({ examples: [1580172454000] })
          .exactOptional(),
        published_after: z
          .int()
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        only_in: z
          .string()
          .default('title,description,author,audio')
          .meta({ examples: ['title,description'] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['English'] })
          .exactOptional(),
        region: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        ocid: z.string().exactOptional(),
        ncid: z.string().exactOptional(),
        safe_mode: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        unique_podcasts: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
