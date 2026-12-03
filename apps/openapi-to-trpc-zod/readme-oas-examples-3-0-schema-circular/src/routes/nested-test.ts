import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const nestedTestRouter = t.router({
  putNestedTest: t.procedure
    .input(
      z.object({
        foo: z.string().exactOptional(),
        arr: z
          .array(z.array(z.array(z.array(z.array(z.array(z.array(z.array(z.array(z.string())))))))))
          .exactOptional(),
        obj: z
          .object({
            ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
              z
                .object({
                  fooa: z
                    .object({
                      'foob:': z.object({ fooc: z.string().exactOptional() }).exactOptional(),
                    })
                    .exactOptional(),
                })
                .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
