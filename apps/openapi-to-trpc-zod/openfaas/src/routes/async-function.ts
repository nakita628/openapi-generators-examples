import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const asyncFunctionRouter = t.router({
  postAsyncFunctionFunctionName: t.procedure
    .input(z.object({ functionName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsyncFunctionFunctionNameNamespace: t.procedure
    .input(z.object({ functionName: z.string(), namespace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
