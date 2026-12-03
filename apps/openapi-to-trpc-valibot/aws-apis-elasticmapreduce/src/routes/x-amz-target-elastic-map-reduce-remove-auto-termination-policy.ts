import { initTRPC, TRPCError } from '@trpc/server'
import {
  RemoveAutoTerminationPolicyInputSchema,
  RemoveAutoTerminationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceRemoveAutoTerminationPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceRemoveAutoTerminationPolicy: t.procedure
    .input(RemoveAutoTerminationPolicyInputSchema)
    .output(RemoveAutoTerminationPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
