import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutAutoTerminationPolicyInputSchema,
  PutAutoTerminationPolicyOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReducePutAutoTerminationPolicyRouter = t.router({
  postXAmzTargetElasticMapReducePutAutoTerminationPolicy: t.procedure
    .input(PutAutoTerminationPolicyInputSchema)
    .output(PutAutoTerminationPolicyOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
