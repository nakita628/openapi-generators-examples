import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionSplitSchema, OutputMultiCollectionSchema } from '../components'

const t = initTRPC.create()

export const SplitCollectionRouter = t.router({
  postSplitCollection: t.procedure
    .input(InputCollectionSplitSchema)
    .output(OutputMultiCollectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
