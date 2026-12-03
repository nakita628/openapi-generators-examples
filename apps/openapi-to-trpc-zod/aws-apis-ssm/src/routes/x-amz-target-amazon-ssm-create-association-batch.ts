import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateAssociationBatchRequestSchema,
  CreateAssociationBatchResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateAssociationBatchRouter = t.router({
  postXAmzTargetAmazonSSMCreateAssociationBatch: t.procedure
    .input(CreateAssociationBatchRequestSchema)
    .output(CreateAssociationBatchResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
