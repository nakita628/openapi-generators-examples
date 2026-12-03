import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDataSourceFromRDSInputSchema,
  CreateDataSourceFromRDSOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateDataSourceFromRDSRouter = t.router({
  postXAmzTargetAmazonML20141212CreateDataSourceFromRDS: t.procedure
    .input(CreateDataSourceFromRDSInputSchema)
    .output(CreateDataSourceFromRDSOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
