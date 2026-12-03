import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const languagesRouter = t.router({
  getLanguages: t.procedure
    .output(
      z.array(
        z.object({
          iso_639_1: z
            .string()
            .meta({ examples: ['en'] })
            .exactOptional(),
          english_name: z
            .string()
            .meta({ examples: ['English'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['English'] })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
