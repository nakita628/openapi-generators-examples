import { os } from '@orpc/server'
import {
  InvalidateProjectCacheInputSchema,
  InvalidateProjectCacheOutputSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006InvalidateProjectCache = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.InvalidateProjectCache',
    description: 'Resets the cache for a project.',
    successDescription: 'Success',
  })
  .input(InvalidateProjectCacheInputSchema)
  .output(InvalidateProjectCacheOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
