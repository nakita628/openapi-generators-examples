import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutBlockPublicAccessConfigurationInputSchema,
  PutBlockPublicAccessConfigurationOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReducePutBlockPublicAccessConfigurationRouter = t.router({
  postXAmzTargetElasticMapReducePutBlockPublicAccessConfiguration: t.procedure
    .input(PutBlockPublicAccessConfigurationInputSchema)
    .output(PutBlockPublicAccessConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
