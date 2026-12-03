import { initTRPC, TRPCError } from '@trpc/server'
import { StartSchemaExtensionRequestSchema, StartSchemaExtensionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416StartSchemaExtensionRouter = t.router({
  postXAmzTargetDirectoryService20150416StartSchemaExtension: t.procedure
    .input(StartSchemaExtensionRequestSchema)
    .output(StartSchemaExtensionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
