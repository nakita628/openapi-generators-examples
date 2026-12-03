import { initTRPC, TRPCError } from '@trpc/server'
import { InputConvertDistanceSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertDistanceRouter = t.router({
  postConvertDistance: t.procedure
    .input(InputConvertDistanceSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
