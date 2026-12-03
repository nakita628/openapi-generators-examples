import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ControlErrorResponseSchema, ControlResponseSchema } from '../components'

const t = initTRPC.create()

export const controlRouter = t.router({
  postControlFormat: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']) }))
    .output(z.xor([ControlResponseSchema, ControlErrorResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
