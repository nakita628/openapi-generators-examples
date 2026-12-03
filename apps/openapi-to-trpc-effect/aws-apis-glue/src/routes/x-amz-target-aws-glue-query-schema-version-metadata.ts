import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  QuerySchemaVersionMetadataInputSchema,
  QuerySchemaVersionMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueQuerySchemaVersionMetadataRouter = t.router({
  postXAmzTargetAWSGlueQuerySchemaVersionMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(QuerySchemaVersionMetadataInputSchema))
    .output(Schema.toStandardSchemaV1(QuerySchemaVersionMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
