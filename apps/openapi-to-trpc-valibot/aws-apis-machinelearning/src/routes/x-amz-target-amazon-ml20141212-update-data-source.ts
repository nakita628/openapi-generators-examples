import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateDataSourceInputSchema, UpdateDataSourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212UpdateDataSourceRouter = t.router({
  postXAmzTargetAmazonML20141212UpdateDataSource: t.procedure
    .input(UpdateDataSourceInputSchema)
    .output(UpdateDataSourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
