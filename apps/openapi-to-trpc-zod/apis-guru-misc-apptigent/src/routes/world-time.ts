import { initTRPC, TRPCError } from '@trpc/server'
import { InputDateTimeConversionSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const WorldTimeRouter = t.router({
  postWorldTime: t.procedure
    .input(InputDateTimeConversionSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
