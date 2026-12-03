import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeCollectionRequestSchema, DescribeCollectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDescribeCollectionRouter = t.router({
  postXAmzTargetRekognitionServiceDescribeCollection: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeCollectionRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
