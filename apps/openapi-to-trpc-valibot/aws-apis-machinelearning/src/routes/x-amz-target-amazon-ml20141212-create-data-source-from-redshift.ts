import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDataSourceFromRedshiftInputSchema,
  CreateDataSourceFromRedshiftOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateDataSourceFromRedshiftRouter = t.router({
  postXAmzTargetAmazonML20141212CreateDataSourceFromRedshift: t.procedure
    .input(CreateDataSourceFromRedshiftInputSchema)
    .output(CreateDataSourceFromRedshiftOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
