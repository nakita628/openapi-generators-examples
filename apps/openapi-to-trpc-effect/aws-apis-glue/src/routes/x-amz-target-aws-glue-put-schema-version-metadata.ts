import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutSchemaVersionMetadataInputSchema,
  PutSchemaVersionMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGluePutSchemaVersionMetadataRouter = t.router({
  postXAmzTargetAWSGluePutSchemaVersionMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(PutSchemaVersionMetadataInputSchema))
    .output(Schema.toStandardSchemaV1(PutSchemaVersionMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
