import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSecurityConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSecurityConfigurationsRouter = t.router({
  postXAmzTargetAWSGlueGetSecurityConfigurations: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(GetSecurityConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
