import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const zebraRouter = t.router({
  getZebra: t.procedure
    .input(
      z.object({
        format: z.string(),
        value: z.string(),
        showlabel: z.boolean().exactOptional(),
        height: z.int().exactOptional(),
        width: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
