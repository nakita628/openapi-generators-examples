import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListAutomaticTapeCreationPoliciesInputSchema,
  ListAutomaticTapeCreationPoliciesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesRouter = t.router({
  postXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPolicies: t.procedure
    .input(ListAutomaticTapeCreationPoliciesInputSchema)
    .output(ListAutomaticTapeCreationPoliciesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
