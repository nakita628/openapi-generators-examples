import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const asyncFunctionRouter = t.router({
  postAsyncFunctionFunctionName: t.procedure
    .input(v.object({ functionName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsyncFunctionFunctionNameNamespace: t.procedure
    .input(v.object({ functionName: v.string(), namespace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
