import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionSearchNumericSchema, OutputCollectionNumberSchema } from '../components'

const t = initTRPC.create()

export const CollectionContainsNumberRouter = t.router({
  postCollectionContainsNumber: t.procedure
    .input(InputCollectionSearchNumericSchema)
    .output(OutputCollectionNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
