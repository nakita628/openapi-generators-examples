import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const phoneRouter = t.router({
  postPhoneEnrich: t.procedure
    .input(
      v.pipe(v.partial(v.object({ Phone: v.string() })), v.metadata({ examples: [{ Phone: '' }] })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
