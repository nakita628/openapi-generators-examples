import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListModelMetadataResponseSchema, ModelMetadataSearchExpressionSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelMetadataRouter = t.router({
  postXAmzTargetSageMakerListModelMetadata: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SearchExpression: v.intersect([
            ModelMetadataSearchExpressionSchema,
            v.pipe(
              v.any(),
              v.description(
                "One or more filters that searches for the specified resource or resources in a search. All resource objects that satisfy the expression's condition are included in the search results. Specify the Framework, FrameworkVersion, Domain or Task to filter supported. Filter names and values are case-sensitive.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListModelMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
