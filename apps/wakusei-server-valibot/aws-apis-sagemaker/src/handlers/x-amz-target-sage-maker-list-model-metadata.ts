import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListModelMetadataResponseSchema, ModelMetadataSearchExpressionSchema } from '../components'

export const postXAmzTargetSageMakerListModelMetadata = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListModelMetadata',
    description:
      'Lists the domain, framework, task, and model name of standard machine learning models found in common model zoos.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SearchExpression: v.optional(
        v.intersect([
          ModelMetadataSearchExpressionSchema,
          v.pipe(
            v.any(),
            v.description(
              "One or more filters that searches for the specified resource or resources in a search. All resource objects that satisfy the expression's condition are included in the search results. Specify the Framework, FrameworkVersion, Domain or Task to filter supported. Filter names and values are case-sensitive.",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListModelMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
