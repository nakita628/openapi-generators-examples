import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const categorizeRouter = t.router({
  postCategorize: t.procedure
    .output(
      z
        .looseObject({})
        .refine((val) => ['failed', 'total', 'transactions'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
