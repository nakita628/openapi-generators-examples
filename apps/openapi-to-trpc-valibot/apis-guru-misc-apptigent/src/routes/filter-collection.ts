import { initTRPC, TRPCError } from '@trpc/server'
import { InputCollectionFilterSchema, OutputCollectionResultSchema } from '../components'

const t = initTRPC.create()

export const FilterCollectionRouter = t.router({
  postFilterCollection: t.procedure
    .input(InputCollectionFilterSchema)
    .output(OutputCollectionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
