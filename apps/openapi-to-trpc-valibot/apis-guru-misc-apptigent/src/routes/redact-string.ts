import { initTRPC, TRPCError } from '@trpc/server'
import { InputRedactStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const RedactStringRouter = t.router({
  postRedactString: t.procedure
    .input(InputRedactStringSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
