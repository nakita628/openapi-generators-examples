import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSecurityConfigurationsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListSecurityConfigurationsRouter = t.router({
  postXAmzTargetElasticMapReduceListSecurityConfigurations: t.procedure
    .input(v.partial(v.object({ Marker: v.string() })))
    .output(ListSecurityConfigurationsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
