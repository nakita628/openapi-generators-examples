import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelMailboxExportJobRequestSchema,
  CancelMailboxExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceCancelMailboxExportJobRouter = t.router({
  postXAmzTargetWorkMailServiceCancelMailboxExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(CancelMailboxExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CancelMailboxExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
