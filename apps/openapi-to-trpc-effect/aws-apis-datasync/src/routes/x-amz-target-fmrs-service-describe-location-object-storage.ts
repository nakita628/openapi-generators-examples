import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeLocationObjectStorageRequestSchema,
  DescribeLocationObjectStorageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetFmrsServiceDescribeLocationObjectStorageRouter = t.router({
  postXAmzTargetFmrsServiceDescribeLocationObjectStorage: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeLocationObjectStorageRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeLocationObjectStorageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
