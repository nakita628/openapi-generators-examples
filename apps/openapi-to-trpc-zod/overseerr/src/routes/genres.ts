import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const genresRouter = t.router({
  getGenresMovie: t.procedure
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .number()
            .meta({ examples: [10751] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Family'] })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGenresTv: t.procedure
    .input(
      z.object({
        language: z
          .string()
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z
            .number()
            .meta({ examples: [18] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['Drama'] })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
