import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelSchemaExtensionRequestSchema,
  CancelSchemaExtensionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CancelSchemaExtensionRouter = t.router({
  postXAmzTargetDirectoryService20150416CancelSchemaExtension: t.procedure
    .input(Schema.toStandardSchemaV1(CancelSchemaExtensionRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelSchemaExtensionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
