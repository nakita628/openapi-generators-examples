import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateSMBSecurityStrategyInputSchema,
  UpdateSMBSecurityStrategyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategy: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSMBSecurityStrategyInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateSMBSecurityStrategyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
