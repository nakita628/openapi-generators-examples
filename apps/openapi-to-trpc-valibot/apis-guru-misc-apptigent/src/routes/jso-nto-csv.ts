import { initTRPC, TRPCError } from '@trpc/server'
import { InputJsonConversionCSVSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const JSONtoCSVRouter = t.router({
  postJSONtoCSV: t.procedure
    .input(InputJsonConversionCSVSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
