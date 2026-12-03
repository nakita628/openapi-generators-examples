import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDataSourceFromS3InputSchema,
  CreateDataSourceFromS3OutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateDataSourceFromS3Router = t.router({
  postXAmzTargetAmazonML20141212CreateDataSourceFromS3: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataSourceFromS3InputSchema))
    .output(Schema.toStandardSchemaV1(CreateDataSourceFromS3OutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
