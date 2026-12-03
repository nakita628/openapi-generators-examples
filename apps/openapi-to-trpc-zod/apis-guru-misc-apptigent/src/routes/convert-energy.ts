import { initTRPC, TRPCError } from '@trpc/server'
import { InputConvertEnergySchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertEnergyRouter = t.router({
  postConvertEnergy: t.procedure
    .input(InputConvertEnergySchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
