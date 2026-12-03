import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionSearchSchema, OutputCollectionStringSchema } from '../components'

const t = initTRPC.create()

export const CollectionEndsWithStringRouter = t.router({
  postCollectionEndsWithString: t.procedure
    .input(InputCollectionSearchSchema)
    .output(OutputCollectionStringSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
