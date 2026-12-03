import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        propWithReadOnly: z.string().meta({ readOnly: true }).exactOptional(),
        propWithWriteOnly: z.string().meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.string().exactOptional(),
        propWithReadOnly: z.string().meta({ readOnly: true }).exactOptional(),
        propWithWriteOnly: z.string().meta({ writeOnly: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
