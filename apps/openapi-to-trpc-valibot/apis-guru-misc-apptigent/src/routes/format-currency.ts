import { initTRPC, TRPCError } from '@trpc/server'
import { InputCurrencyFormatSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const FormatCurrencyRouter = t.router({
  postFormatCurrency: t.procedure
    .input(InputCurrencyFormatSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
