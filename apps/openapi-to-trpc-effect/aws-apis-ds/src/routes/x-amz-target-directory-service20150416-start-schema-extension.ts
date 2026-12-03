import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartSchemaExtensionRequestSchema, StartSchemaExtensionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416StartSchemaExtensionRouter = t.router({
  postXAmzTargetDirectoryService20150416StartSchemaExtension: t.procedure
    .input(Schema.toStandardSchemaV1(StartSchemaExtensionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartSchemaExtensionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
