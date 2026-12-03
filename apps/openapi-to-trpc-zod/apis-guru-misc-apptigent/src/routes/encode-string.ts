import { initTRPC, TRPCError } from '@trpc/server'
import { InputStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const EncodeStringRouter = t.router({
  postEncodeString: t.procedure
    .input(InputStringSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
