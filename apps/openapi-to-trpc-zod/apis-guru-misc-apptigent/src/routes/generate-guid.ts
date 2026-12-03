import { initTRPC, TRPCError } from '@trpc/server'
import { InputGenerateUniqueIDSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const GenerateGuidRouter = t.router({
  postGenerateGuid: t.procedure
    .input(InputGenerateUniqueIDSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
