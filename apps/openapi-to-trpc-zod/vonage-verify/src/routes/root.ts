import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RequestErrorResponseSchema, RequestResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postFormat: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']) }))
    .output(z.xor([RequestResponseSchema, RequestErrorResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
