import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ImageNameSchema,
  ImageVersionNumberSchema,
  ListAliasesResponseSchema,
  SageMakerImageVersionAliasSchema,
} from '../components'

export const postXAmzTargetSageMakerListAliases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListAliases',
    description: 'Lists the aliases of a specified image or image version.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ImageName: type(ImageNameSchema).and(type('unknown').describe('The name of the image.')),
      'Alias?': type(SageMakerImageVersionAliasSchema).and(
        type('unknown').describe('The alias of the image version.'),
      ),
      'Version?': type(ImageVersionNumberSchema).and(
        type('unknown').describe(
          'The version of the image. If image version is not specified, the aliases of all versions of the image are listed.',
        ),
      ),
    }),
  )
  .output(ListAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
