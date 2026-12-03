import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListLongTermPricingResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLongTermPricingResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
