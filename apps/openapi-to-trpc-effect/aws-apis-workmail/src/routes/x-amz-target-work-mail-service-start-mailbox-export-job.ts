import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartMailboxExportJobRequestSchema,
  StartMailboxExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceStartMailboxExportJobRouter = t.router({
  postXAmzTargetWorkMailServiceStartMailboxExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(StartMailboxExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(StartMailboxExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
