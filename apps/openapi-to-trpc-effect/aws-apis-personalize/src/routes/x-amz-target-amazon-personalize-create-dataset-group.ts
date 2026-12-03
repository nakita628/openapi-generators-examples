import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDatasetGroupRequestSchema, CreateDatasetGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeCreateDatasetGroupRouter = t.router({
  postXAmzTargetAmazonPersonalizeCreateDatasetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDatasetGroupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDatasetGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
