import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const addressRouter = t.router({
  postAddressAutocomplete: t.procedure
    .input(
      z.object({ Input: z.string().exactOptional() }).meta({ examples: [{ Input: '1821 Q' }] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
