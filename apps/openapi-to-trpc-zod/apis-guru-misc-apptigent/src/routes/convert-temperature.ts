import { initTRPC, TRPCError } from '@trpc/server'
import { InputConvertTemperatureSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertTemperatureRouter = t.router({
  postConvertTemperature: t.procedure
    .input(InputConvertTemperatureSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
