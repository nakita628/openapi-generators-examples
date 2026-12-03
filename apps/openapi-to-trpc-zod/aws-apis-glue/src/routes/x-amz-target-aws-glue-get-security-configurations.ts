import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSecurityConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetSecurityConfigurationsRouter = t.router({
  postXAmzTargetAWSGlueGetSecurityConfigurations: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(GetSecurityConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
