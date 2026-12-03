import { initTRPC, TRPCError } from '@trpc/server'
import { ListConfigurationsRequestSchema, ListConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101ListConfigurationsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101ListConfigurations: t.procedure
    .input(ListConfigurationsRequestSchema)
    .output(ListConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
