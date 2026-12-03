import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RunFleetAdvisorLsaAnalysisResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysisRouter = t.router({
  postXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysis: t.procedure
    .output(Schema.toStandardSchemaV1(RunFleetAdvisorLsaAnalysisResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
