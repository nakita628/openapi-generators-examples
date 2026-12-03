import { initTRPC, TRPCError } from '@trpc/server'
import {
  CancelSchemaExtensionRequestSchema,
  CancelSchemaExtensionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CancelSchemaExtensionRouter = t.router({
  postXAmzTargetDirectoryService20150416CancelSchemaExtension: t.procedure
    .input(CancelSchemaExtensionRequestSchema)
    .output(CancelSchemaExtensionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
