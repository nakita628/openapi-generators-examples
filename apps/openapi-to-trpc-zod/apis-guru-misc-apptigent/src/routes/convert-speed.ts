import { initTRPC, TRPCError } from '@trpc/server'
import { InputConvertSpeedSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertSpeedRouter = t.router({
  postConvertSpeed: t.procedure
    .input(InputConvertSpeedSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
