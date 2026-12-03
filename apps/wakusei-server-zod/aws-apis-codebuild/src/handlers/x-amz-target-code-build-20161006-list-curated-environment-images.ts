import { os } from '@orpc/server'
import {
  ListCuratedEnvironmentImagesInputSchema,
  ListCuratedEnvironmentImagesOutputSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006ListCuratedEnvironmentImages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListCuratedEnvironmentImages',
    description: 'Gets information about Docker images that are managed by CodeBuild.',
    successDescription: 'Success',
  })
  .input(ListCuratedEnvironmentImagesInputSchema)
  .output(ListCuratedEnvironmentImagesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
