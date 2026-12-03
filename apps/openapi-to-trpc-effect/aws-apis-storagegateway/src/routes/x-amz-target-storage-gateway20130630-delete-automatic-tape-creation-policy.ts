import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAutomaticTapeCreationPolicyInputSchema,
  DeleteAutomaticTapeCreationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAutomaticTapeCreationPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteAutomaticTapeCreationPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
