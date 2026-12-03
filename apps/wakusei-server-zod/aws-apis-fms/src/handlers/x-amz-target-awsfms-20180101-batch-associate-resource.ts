import { os } from '@orpc/server'
import {
  BatchAssociateResourceRequestSchema,
  BatchAssociateResourceResponseSchema,
} from '../components'

export const postXAmzTargetAWSFMS20180101BatchAssociateResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource',
    description: 'Associate resources to a Firewall Manager resource set.',
    successDescription: 'Success',
  })
  .input(BatchAssociateResourceRequestSchema)
  .output(BatchAssociateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
