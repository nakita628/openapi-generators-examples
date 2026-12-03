import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cityRouter = t.router({
  getCity: t.procedure
    .input(
      z.object({
        key: z.string(),
        lng: z.number(),
        lat: z.number(),
        format: z.enum(['json', 'xml']).exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
