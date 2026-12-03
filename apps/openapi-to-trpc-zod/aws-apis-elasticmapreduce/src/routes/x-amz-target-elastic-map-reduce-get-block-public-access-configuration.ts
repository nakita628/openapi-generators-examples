import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetBlockPublicAccessConfigurationInputSchema,
  GetBlockPublicAccessConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetBlockPublicAccessConfigurationRouter = t.router({
  postXAmzTargetElasticMapReduceGetBlockPublicAccessConfiguration: t.procedure
    .input(GetBlockPublicAccessConfigurationInputSchema)
    .output(GetBlockPublicAccessConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
