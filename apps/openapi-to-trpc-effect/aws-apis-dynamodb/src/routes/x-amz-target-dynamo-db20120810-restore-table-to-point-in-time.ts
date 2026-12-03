import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RestoreTableToPointInTimeInputSchema,
  RestoreTableToPointInTimeOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810RestoreTableToPointInTimeRouter = t.router({
  postXAmzTargetDynamoDB20120810RestoreTableToPointInTime: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreTableToPointInTimeInputSchema))
    .output(Schema.toStandardSchemaV1(RestoreTableToPointInTimeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
