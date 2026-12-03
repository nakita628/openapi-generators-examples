import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const txRouter = t.router({
  postTxSubmit: t.procedure
    .output(
      v.pipe(
        v.pipe(v.string(), v.hexadecimal(), v.codePoints(64)),
        v.metadata({
          examples: ['d1662b24fa9fe985fc2dce47455df399cb2e31e1e1819339e885801cc3578908'],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
