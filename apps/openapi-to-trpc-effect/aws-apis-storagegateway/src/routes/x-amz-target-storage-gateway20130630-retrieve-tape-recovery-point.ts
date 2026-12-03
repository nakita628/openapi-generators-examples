import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RetrieveTapeRecoveryPointInputSchema,
  RetrieveTapeRecoveryPointOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointRouter = t.router({
  postXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPoint: t.procedure
    .input(Schema.toStandardSchemaV1(RetrieveTapeRecoveryPointInputSchema))
    .output(Schema.toStandardSchemaV1(RetrieveTapeRecoveryPointOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
