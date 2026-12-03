import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RemoveSchemaVersionMetadataInputSchema,
  RemoveSchemaVersionMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueRemoveSchemaVersionMetadataRouter = t.router({
  postXAmzTargetAWSGlueRemoveSchemaVersionMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveSchemaVersionMetadataInputSchema))
    .output(Schema.toStandardSchemaV1(RemoveSchemaVersionMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
