import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportHubContentRequestSchema, ImportHubContentResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerImportHubContentRouter = t.router({
  postXAmzTargetSageMakerImportHubContent: t.procedure
    .input(Schema.toStandardSchemaV1(ImportHubContentRequestSchema))
    .output(Schema.toStandardSchemaV1(ImportHubContentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
