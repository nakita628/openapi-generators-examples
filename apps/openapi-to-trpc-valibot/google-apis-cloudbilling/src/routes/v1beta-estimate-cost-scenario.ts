import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CostScenarioSchema, EstimateCostScenarioWithListPriceResponseSchema } from '../components'

const t = initTRPC.create()

export const v1betaEstimateCostScenarioRouter = t.router({
  postV1betaEstimateCostScenario: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          costScenario: v.pipe(
            CostScenarioSchema,
            v.description('The scenario to estimate costs for.'),
          ),
        }),
      ),
    )
    .output(EstimateCostScenarioWithListPriceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
