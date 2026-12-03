import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateConditionalForwarderRequestSchema,
  CreateConditionalForwarderResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateConditionalForwarderRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateConditionalForwarder: t.procedure
    .input(Schema.toStandardSchemaV1(CreateConditionalForwarderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateConditionalForwarderResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
