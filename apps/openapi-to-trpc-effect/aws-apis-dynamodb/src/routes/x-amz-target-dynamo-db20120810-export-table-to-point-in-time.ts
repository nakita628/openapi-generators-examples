import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ExportTableToPointInTimeInputSchema,
  ExportTableToPointInTimeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ExportTableToPointInTimeRouter = t.router({
  postXAmzTargetDynamoDB20120810ExportTableToPointInTime: t.procedure
    .input(Schema.toStandardSchemaV1(ExportTableToPointInTimeInputSchema))
    .output(Schema.toStandardSchemaV1(ExportTableToPointInTimeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
