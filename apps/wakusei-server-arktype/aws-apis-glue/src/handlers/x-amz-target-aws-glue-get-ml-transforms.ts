import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  GetMLTransformsResponseSchema,
  TransformFilterCriteriaSchema,
  TransformSortCriteriaSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetMLTransforms = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetMLTransforms',
    description:
      'Gets a sortable, filterable list of existing Glue machine learning transforms. Machine learning transforms are a special type of transform that use machine learning to learn the details of the transformation to be performed by learning from examples provided by humans. These transformations are then saved by Glue, and you can retrieve their metadata by calling <code>GetMLTransforms</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filter?': type(TransformFilterCriteriaSchema).and(
        type('unknown').describe('The filter transformation criteria.'),
      ),
      'Sort?': type(TransformSortCriteriaSchema).and(
        type('unknown').describe('The sorting criteria.'),
      ),
    }),
  )
  .output(GetMLTransformsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
