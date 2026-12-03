import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCostCategoryDefinitionsResponseSchema, ZonedDateTimeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          EffectiveOn: v.intersect([
            ZonedDateTimeSchema,
            v.pipe(v.any(), v.description('The date when the Cost Category was effective. ')),
          ]),
        }),
      ),
    )
    .output(ListCostCategoryDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
