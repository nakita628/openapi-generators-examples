import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListSecurityConfigurationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListSecurityConfigurationsRouter = t.router({
  postXAmzTargetElasticMapReduceListSecurityConfigurations: t.procedure
    .input(z.object({ Marker: z.string().exactOptional() }))
    .output(ListSecurityConfigurationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
