import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionConversionXMLSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const CollectionToXMLRouter = t.router({
  postCollectionToXML: t.procedure
    .input(InputCollectionConversionXMLSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
