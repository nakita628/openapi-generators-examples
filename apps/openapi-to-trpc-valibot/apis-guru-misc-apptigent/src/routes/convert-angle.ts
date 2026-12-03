import { initTRPC, TRPCError } from '@trpc/server'
import { InputConvertAngleSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertAngleRouter = t.router({
  postConvertAngle: t.procedure
    .input(InputConvertAngleSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
