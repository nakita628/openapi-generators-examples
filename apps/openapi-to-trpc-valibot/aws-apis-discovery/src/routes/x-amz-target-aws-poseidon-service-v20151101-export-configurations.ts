import { initTRPC, TRPCError } from '@trpc/server'
import { ExportConfigurationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSPoseidonServiceV20151101ExportConfigurationsRouter = t.router({
  postXAmzTargetAWSPoseidonServiceV20151101ExportConfigurations: t.procedure
    .output(ExportConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
