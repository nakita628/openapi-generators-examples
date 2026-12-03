import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeRecordInputSchema, DescribeRecordOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceDescribeRecordRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceDescribeRecord: t.procedure
    .input(DescribeRecordInputSchema)
    .output(DescribeRecordOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
