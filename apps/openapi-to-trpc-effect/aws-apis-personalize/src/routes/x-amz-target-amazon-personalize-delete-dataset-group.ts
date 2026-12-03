import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDatasetGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeDeleteDatasetGroupRouter = t.router({
  postXAmzTargetAmazonPersonalizeDeleteDatasetGroup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDatasetGroupRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
