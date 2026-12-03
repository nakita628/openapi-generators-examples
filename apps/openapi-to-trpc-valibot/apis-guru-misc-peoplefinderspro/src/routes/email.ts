import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const emailRouter = t.router({
  postEmailEnrich: t.procedure
    .input(
      v.pipe(v.partial(v.object({ Email: v.string() })), v.metadata({ examples: [{ Email: '' }] })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
