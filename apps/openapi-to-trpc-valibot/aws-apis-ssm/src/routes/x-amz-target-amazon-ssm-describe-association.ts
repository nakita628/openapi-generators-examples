import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeAssociationRequestSchema, DescribeAssociationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAssociationRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAssociation: t.procedure
    .input(DescribeAssociationRequestSchema)
    .output(DescribeAssociationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
