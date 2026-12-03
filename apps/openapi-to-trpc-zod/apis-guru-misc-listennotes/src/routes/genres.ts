import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetGenresResponseSchema } from '../components'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenres: t.procedure
    .input(
      z.object({
        top_level_only: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(GetGenresResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
