import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const networkRouter = t.router({
  getNetwork: t.procedure
    .input(
      z.object({
        net: z.string(),
        nam: z.string(),
        lat: z.float32(),
        lon: z.float32(),
        alt: z.int32(),
        rxg: z.float32().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
