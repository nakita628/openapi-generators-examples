import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const oneOfWithTypeRouter = t.router({
  postOneOfWithType: t.procedure
    .input(
      v.partial(
        v.object({
          event: v.union([
            v.pipe(v.any(), v.description('oneof one')),
            v.pipe(v.any(), v.description('oneof two')),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
