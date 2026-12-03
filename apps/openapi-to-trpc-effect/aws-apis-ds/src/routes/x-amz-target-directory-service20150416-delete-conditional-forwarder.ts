import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteConditionalForwarderRequestSchema,
  DeleteConditionalForwarderResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteConditionalForwarderRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteConditionalForwarder: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConditionalForwarderRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteConditionalForwarderResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
