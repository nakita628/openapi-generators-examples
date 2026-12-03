import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListVolumeRecoveryPointsInputSchema,
  ListVolumeRecoveryPointsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListVolumeRecoveryPointsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListVolumeRecoveryPoints: t.procedure
    .input(Schema.toStandardSchemaV1(ListVolumeRecoveryPointsInputSchema))
    .output(Schema.toStandardSchemaV1(ListVolumeRecoveryPointsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
