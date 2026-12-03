import { initTRPC, TRPCError } from '@trpc/server'
import { InputStringContainsSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const ContainsStringRouter = t.router({
  postContainsString: t.procedure
    .input(InputStringContainsSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
