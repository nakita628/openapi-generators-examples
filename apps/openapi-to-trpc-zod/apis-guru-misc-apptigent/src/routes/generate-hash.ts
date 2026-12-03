import { initTRPC, TRPCError } from '@trpc/server'
import { InputGenerateHashSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const GenerateHashRouter = t.router({
  postGenerateHash: t.procedure
    .input(InputGenerateHashSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
