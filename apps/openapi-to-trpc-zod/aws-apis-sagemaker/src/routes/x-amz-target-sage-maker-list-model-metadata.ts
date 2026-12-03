import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListModelMetadataResponseSchema, ModelMetadataSearchExpressionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelMetadataRouter = t.router({
  postXAmzTargetSageMakerListModelMetadata: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SearchExpression: z
          .intersection(
            ModelMetadataSearchExpressionSchema,
            z
              .any()
              .meta({
                description:
                  "One or more filters that searches for the specified resource or resources in a search. All resource objects that satisfy the expression's condition are included in the search results. Specify the Framework, FrameworkVersion, Domain or Task to filter supported. Filter names and values are case-sensitive.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
