import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeImportInputSchema, DescribeImportOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeImportRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeImport: t.procedure
    .input(DescribeImportInputSchema)
    .output(DescribeImportOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
