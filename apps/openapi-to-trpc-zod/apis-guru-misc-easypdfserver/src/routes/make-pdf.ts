import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const makePdfRouter = t.router({
  postMakePdf: t.procedure
    .input(
      z.object({
        html: z.string().exactOptional(),
        key: z.string(),
        url: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
