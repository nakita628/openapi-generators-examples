import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDataSourceInputSchema, DeleteDataSourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212DeleteDataSourceRouter = t.router({
  postXAmzTargetAmazonML20141212DeleteDataSource: t.procedure
    .input(DeleteDataSourceInputSchema)
    .output(DeleteDataSourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
