import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListAutomaticTapeCreationPoliciesInputSchema,
  ListAutomaticTapeCreationPoliciesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPolicies: t.procedure
    .input(Schema.toStandardSchemaV1(ListAutomaticTapeCreationPoliciesInputSchema))
    .output(Schema.toStandardSchemaV1(ListAutomaticTapeCreationPoliciesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
