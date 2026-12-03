import { initTRPC, TRPCError } from '@trpc/server'
import { InputConvertAreaSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertAreaRouter = t.router({
  postConvertArea: t.procedure
    .input(InputConvertAreaSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
