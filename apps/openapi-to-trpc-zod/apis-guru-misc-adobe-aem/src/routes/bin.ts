import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const binRouter = t.router({
  getBinQuerybuilderJson: t.procedure
    .input(
      z.object({
        path: z.string(),
        'p.limit': z.number(),
        '1_property': z.string(),
        '1_property.value': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBinQuerybuilderJson: t.procedure
    .input(
      z.object({
        path: z.string(),
        'p.limit': z.number(),
        '1_property': z.string(),
        '1_property.value': z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
