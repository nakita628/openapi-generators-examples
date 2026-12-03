import { os } from '@orpc/server'
import {
  GetApplicationRevisionInputSchema,
  GetApplicationRevisionOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006GetApplicationRevision = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.GetApplicationRevision',
    description: 'Gets information about an application revision.',
    successDescription: 'Success',
  })
  .input(GetApplicationRevisionInputSchema)
  .output(GetApplicationRevisionOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
