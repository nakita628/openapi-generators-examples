import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const addressRouter = t.router({
  postAddressAutocomplete: t.procedure
    .input(
      v.pipe(
        v.partial(v.object({ Input: v.string() })),
        v.metadata({ examples: [{ Input: '1821 Q' }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
