import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const nestedTestRouter = t.router({
  putNestedTest: t.procedure
    .input(
      v.partial(
        v.object({
          foo: v.string(),
          arr: v.array(
            v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.string())))))))),
          ),
          obj: v.partial(
            v.object({
              ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
                v.partial(
                  v.object({
                    fooa: v.partial(
                      v.object({ 'foob:': v.partial(v.object({ fooc: v.string() })) }),
                    ),
                  }),
                ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
