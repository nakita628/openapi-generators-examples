import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetAutoTerminationPolicyInputSchema,
  GetAutoTerminationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetAutoTerminationPolicyRouter = t.router({
  postXAmzTargetElasticMapReduceGetAutoTerminationPolicy: t.procedure
    .input(GetAutoTerminationPolicyInputSchema)
    .output(GetAutoTerminationPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
