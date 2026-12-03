import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      modelId: z
        .intersection(ModelIdentifierSchema, z.any().meta({ description: 'The model ID.' }))
        .exactOptional(),
      modelVersionNumber: z
        .intersection(
          FloatVersionStringSchema,
          z.any().meta({ description: 'The model version number.' }),
        )
        .exactOptional(),
      modelType: z
        .intersection(ModelTypeEnumSchema, z.any().meta({ description: 'The model type.' }))
        .exactOptional(),
    }),
  )
  .output(DescribeModelVersionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
