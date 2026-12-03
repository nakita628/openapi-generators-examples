import { initTRPC, TRPCError } from '@trpc/server'
import { InputDateTimeFormatSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const FormatDateTimeRouter = t.router({
  postFormatDateTime: t.procedure
    .input(InputDateTimeFormatSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
