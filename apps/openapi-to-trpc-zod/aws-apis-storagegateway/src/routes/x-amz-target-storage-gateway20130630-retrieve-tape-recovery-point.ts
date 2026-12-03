import { initTRPC, TRPCError } from '@trpc/server'
import {
  RetrieveTapeRecoveryPointInputSchema,
  RetrieveTapeRecoveryPointOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointRouter = t.router({
  postXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPoint: t.procedure
    .input(RetrieveTapeRecoveryPointInputSchema)
    .output(RetrieveTapeRecoveryPointOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
