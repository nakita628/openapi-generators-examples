import { initTRPC, TRPCError } from '@trpc/server'
import { InputJsonConversionXMLSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const JSONtoXMLRouter = t.router({
  postJSONtoXML: t.procedure
    .input(InputJsonConversionXMLSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
