import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(z.object({ q: z.string() }))
    .output(
      z.object({
        company_name: z.string().exactOptional(),
        environment_score: z.number().exactOptional(),
        governance_score: z.number().exactOptional(),
        last_processing_date: z.iso.date().exactOptional(),
        social_score: z.number().exactOptional(),
        total: z.number().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
