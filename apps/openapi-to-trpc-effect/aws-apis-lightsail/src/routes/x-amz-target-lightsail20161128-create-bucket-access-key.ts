import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateBucketAccessKeyRequestSchema,
  CreateBucketAccessKeyResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateBucketAccessKeyRouter = t.router({
  postXAmzTargetLightsail20161128CreateBucketAccessKey: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBucketAccessKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBucketAccessKeyResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
