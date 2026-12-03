import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartMethodsJsonRouter = t.router({
  getCartMethodsJson: t.procedure
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ method: v.array(v.string()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
