import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteBucketAccessKeyRequestSchema,
  DeleteBucketAccessKeyResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteBucketAccessKeyRouter = t.router({
  postXAmzTargetLightsail20161128DeleteBucketAccessKey: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBucketAccessKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBucketAccessKeyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
