import { initTRPC, TRPCError } from '@trpc/server'
import { InputCsvConversionJSONSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const CSVtoJSONRouter = t.router({
  postCSVtoJSON: t.procedure
    .input(InputCsvConversionJSONSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
