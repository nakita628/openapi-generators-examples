import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionSortSchema, OutputCollectionResultSchema } from '../components'

const t = initTRPC.create()

export const SortCollectionRouter = t.router({
  postSortCollection: t.procedure
    .input(InputCollectionSortSchema)
    .output(OutputCollectionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
