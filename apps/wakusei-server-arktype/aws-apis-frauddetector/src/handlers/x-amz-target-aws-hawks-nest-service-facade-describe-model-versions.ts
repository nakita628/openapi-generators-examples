import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'modelId?': type(ModelIdentifierSchema).and(type('unknown').describe('The model ID.')),
      'modelVersionNumber?': type(FloatVersionStringSchema).and(
        type('unknown').describe('The model version number.'),
      ),
      'modelType?': type(ModelTypeEnumSchema).and(type('unknown').describe('The model type.')),
    }),
  )
  .output(DescribeModelVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
