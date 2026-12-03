import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAssociationRequestSchema, DescribeAssociationResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeAssociationRouter = t.router({
  postXAmzTargetAmazonSSMDescribeAssociation: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAssociationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeAssociationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
