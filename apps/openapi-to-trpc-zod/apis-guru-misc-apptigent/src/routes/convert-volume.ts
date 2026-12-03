import { initTRPC, TRPCError } from '@trpc/server'
import { InputConvertVolumeSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertVolumeRouter = t.router({
  postConvertVolume: t.procedure
    .input(InputConvertVolumeSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
