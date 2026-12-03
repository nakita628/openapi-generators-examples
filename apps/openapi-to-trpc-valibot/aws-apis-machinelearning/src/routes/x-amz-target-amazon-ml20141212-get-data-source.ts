import { initTRPC, TRPCError } from '@trpc/server'
import { GetDataSourceInputSchema, GetDataSourceOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212GetDataSourceRouter = t.router({
  postXAmzTargetAmazonML20141212GetDataSource: t.procedure
    .input(GetDataSourceInputSchema)
    .output(GetDataSourceOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
