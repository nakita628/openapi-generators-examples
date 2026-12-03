import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCostCategoryDefinitionsResponseSchema, ZonedDateTimeSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsRouter = t.router({
  postXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EffectiveOn: z
          .intersection(
            ZonedDateTimeSchema,
            z.any().meta({ description: 'The date when the Cost Category was effective. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCostCategoryDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
