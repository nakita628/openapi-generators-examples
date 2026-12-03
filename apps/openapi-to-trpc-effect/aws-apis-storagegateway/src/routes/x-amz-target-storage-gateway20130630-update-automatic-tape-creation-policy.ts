import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateAutomaticTapeCreationPolicyInputSchema,
  UpdateAutomaticTapeCreationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAutomaticTapeCreationPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateAutomaticTapeCreationPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
