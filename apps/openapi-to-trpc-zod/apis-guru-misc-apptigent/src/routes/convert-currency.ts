import { initTRPC, TRPCError } from '@trpc/server'
import { InputCurrencyConversionSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertCurrencyRouter = t.router({
  postConvertCurrency: t.procedure
    .input(InputCurrencyConversionSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
