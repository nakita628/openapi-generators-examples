import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const categorizeRouter = t.router({
  postCategorize: t.procedure
    .output(
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['failed', 'total', 'transactions'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
