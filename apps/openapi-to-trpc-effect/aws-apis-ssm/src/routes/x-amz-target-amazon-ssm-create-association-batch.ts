import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAssociationBatchRequestSchema,
  CreateAssociationBatchResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMCreateAssociationBatchRouter = t.router({
  postXAmzTargetAmazonSSMCreateAssociationBatch: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAssociationBatchRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAssociationBatchResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
