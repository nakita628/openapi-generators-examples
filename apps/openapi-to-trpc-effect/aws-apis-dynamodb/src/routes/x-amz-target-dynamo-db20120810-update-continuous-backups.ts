import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateContinuousBackupsInputSchema,
  UpdateContinuousBackupsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateContinuousBackupsRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateContinuousBackups: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateContinuousBackupsInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateContinuousBackupsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
