import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteExplainabilityExportRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonForecastDeleteExplainabilityExportRouter = t.router({
  postXAmzTargetAmazonForecastDeleteExplainabilityExport: t.procedure
    .input(DeleteExplainabilityExportRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
