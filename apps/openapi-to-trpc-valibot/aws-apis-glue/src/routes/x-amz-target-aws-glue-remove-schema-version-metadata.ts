import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveSchemaVersionMetadataInputSchema,
  RemoveSchemaVersionMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueRemoveSchemaVersionMetadataRouter = t.router({
  postXAmzTargetAWSGlueRemoveSchemaVersionMetadata: t.procedure
    .input(RemoveSchemaVersionMetadataInputSchema)
    .output(RemoveSchemaVersionMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
