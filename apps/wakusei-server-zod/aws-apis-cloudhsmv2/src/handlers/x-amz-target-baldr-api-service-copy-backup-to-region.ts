import { os } from '@orpc/server'
import { CopyBackupToRegionRequestSchema, CopyBackupToRegionResponseSchema } from '../components'

export const postXAmzTargetBaldrApiServiceCopyBackupToRegion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.CopyBackupToRegion',
    description: 'Copy an AWS CloudHSM cluster backup to a different region.',
    successDescription: 'Success',
  })
  .input(CopyBackupToRegionRequestSchema)
  .output(CopyBackupToRegionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
