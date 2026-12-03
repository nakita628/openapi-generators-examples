import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionConversionSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const CollectionToJSONRouter = t.router({
  postCollectionToJSON: t.procedure
    .input(InputCollectionConversionSchema)
    .output(OutputStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
