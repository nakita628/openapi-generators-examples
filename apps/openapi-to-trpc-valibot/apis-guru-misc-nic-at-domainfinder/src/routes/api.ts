import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Suggest: t.procedure
    .input(v.object({ term: v.string() }))
    .output(
      v.pipe(
        v.partial(v.object({ '': v.array(v.string()) })),
        v.metadata({ examples: [['mynewdomain.at', 'newdomain.at']] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
