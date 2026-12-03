import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetClusterSessionCredentialsInputSchema,
  GetClusterSessionCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceGetClusterSessionCredentialsRouter = t.router({
  postXAmzTargetElasticMapReduceGetClusterSessionCredentials: t.procedure
    .input(GetClusterSessionCredentialsInputSchema)
    .output(GetClusterSessionCredentialsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
