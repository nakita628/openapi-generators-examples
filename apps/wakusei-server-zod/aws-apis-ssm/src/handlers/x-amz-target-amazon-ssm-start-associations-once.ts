import { os } from '@orpc/server'
import {
  StartAssociationsOnceRequestSchema,
  StartAssociationsOnceResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMStartAssociationsOnce = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.StartAssociationsOnce',
    description:
      'Runs an association immediately and only one time. This operation can be helpful when troubleshooting associations.',
    successDescription: 'Success',
  })
  .input(StartAssociationsOnceRequestSchema)
  .output(StartAssociationsOnceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
