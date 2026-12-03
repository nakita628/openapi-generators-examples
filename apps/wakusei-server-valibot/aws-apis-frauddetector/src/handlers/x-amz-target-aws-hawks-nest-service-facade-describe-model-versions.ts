import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeModelVersionsResultSchema,
  FloatVersionStringSchema,
  ModelIdentifierSchema,
  ModelTypeEnumSchema,
} from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeDescribeModelVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.DescribeModelVersions',
    description:
      'Gets all of the model versions for the specified model type or for the specified model type and model ID. You can also get details for a single, specified model version. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      modelId: v.optional(
        v.intersect([ModelIdentifierSchema, v.pipe(v.any(), v.description('The model ID.'))]),
      ),
      modelVersionNumber: v.optional(
        v.intersect([
          FloatVersionStringSchema,
          v.pipe(v.any(), v.description('The model version number.')),
        ]),
      ),
      modelType: v.optional(
        v.intersect([ModelTypeEnumSchema, v.pipe(v.any(), v.description('The model type.'))]),
      ),
    }),
  )
  .output(DescribeModelVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
