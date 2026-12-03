import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CostScenarioSchema,
  EstimateCostScenarioForBillingAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const v1betaRouter = t.router({
  postV1betaBillingAccountEstimateCostScenario: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          billingAccount: Schema.String,
          costScenario: Schema.optionalKey(
            CostScenarioSchema.annotate({ description: 'The scenario to estimate costs for.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EstimateCostScenarioForBillingAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
