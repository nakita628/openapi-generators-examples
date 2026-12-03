import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oneOfWithTypeRouter = t.router({
  postOneOfWithType: t.procedure
    .input(
      z.object({
        event: z
          .xor([
            z.any().meta({ description: 'oneof one' }),
            z.any().meta({ description: 'oneof two' }),
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
