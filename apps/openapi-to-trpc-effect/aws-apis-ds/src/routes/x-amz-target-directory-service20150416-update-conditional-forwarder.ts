import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateConditionalForwarderRequestSchema,
  UpdateConditionalForwarderResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateConditionalForwarderRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateConditionalForwarder: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateConditionalForwarderRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateConditionalForwarderResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
