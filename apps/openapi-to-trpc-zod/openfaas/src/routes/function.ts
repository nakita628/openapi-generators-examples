import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const functionRouter = t.router({
  postFunctionFunctionName: t.procedure
    .input(z.object({ functionName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFunctionFunctionNameNamespace: t.procedure
    .input(z.object({ functionName: z.string(), namespace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
