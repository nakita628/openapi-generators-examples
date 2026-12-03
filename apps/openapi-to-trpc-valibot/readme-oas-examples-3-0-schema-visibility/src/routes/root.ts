import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  post: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          propWithReadOnly: v.pipe(v.string(), v.metadata({ readOnly: true })),
          propWithWriteOnly: v.pipe(v.string(), v.metadata({ writeOnly: true })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          id: v.string(),
          propWithReadOnly: v.pipe(v.string(), v.metadata({ readOnly: true })),
          propWithWriteOnly: v.pipe(v.string(), v.metadata({ writeOnly: true })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
