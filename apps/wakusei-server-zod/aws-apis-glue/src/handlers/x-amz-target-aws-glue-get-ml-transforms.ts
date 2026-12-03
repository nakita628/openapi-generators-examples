import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .intersection(
          TransformFilterCriteriaSchema,
          z.any().meta({ description: 'The filter transformation criteria.' }),
        )
        .exactOptional(),
      Sort: z
        .intersection(
          TransformSortCriteriaSchema,
          z.any().meta({ description: 'The sorting criteria.' }),
        )
        .exactOptional(),
    }),
  )
  .output(GetMLTransformsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
