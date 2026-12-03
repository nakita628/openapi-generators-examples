import { initTRPC, TRPCError } from '@trpc/server'
import { PrintRequestSchema, PrintResponseSchema } from '../components'

const t = initTRPC.create()

export const printRouter = t.router({
  postPrint: t.procedure
    .input(PrintRequestSchema)
    .output(PrintResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
