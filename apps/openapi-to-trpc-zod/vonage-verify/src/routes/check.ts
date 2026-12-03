import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CheckErrorResponseSchema, CheckResponseSchema } from '../components'

const t = initTRPC.create()

export const checkRouter = t.router({
  postCheckFormat: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']) }))
    .output(z.xor([CheckResponseSchema, CheckErrorResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
