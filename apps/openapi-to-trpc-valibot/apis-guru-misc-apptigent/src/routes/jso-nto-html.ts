import { initTRPC, TRPCError } from '@trpc/server'
import { InputJsonConversionHTMLSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const JSONtoHTMLRouter = t.router({
  postJSONtoHTML: t.procedure
    .input(InputJsonConversionHTMLSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
