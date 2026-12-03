import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const regionsRouter = t.router({
  getRegions: t.procedure
    .output(
      z.array(
        z.object({
          iso_3166_1: z
            .string()
            .meta({ examples: ['US'] })
            .exactOptional(),
          english_name: z
            .string()
            .meta({ examples: ['United States of America'] })
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
