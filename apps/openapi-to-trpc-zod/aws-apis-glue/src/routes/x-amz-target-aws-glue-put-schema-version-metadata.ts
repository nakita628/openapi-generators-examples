import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutSchemaVersionMetadataInputSchema,
  PutSchemaVersionMetadataResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGluePutSchemaVersionMetadataRouter = t.router({
  postXAmzTargetAWSGluePutSchemaVersionMetadata: t.procedure
    .input(PutSchemaVersionMetadataInputSchema)
    .output(PutSchemaVersionMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
