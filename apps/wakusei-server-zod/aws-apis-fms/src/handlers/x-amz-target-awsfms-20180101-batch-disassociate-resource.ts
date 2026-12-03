import { os } from '@orpc/server'
import {
  BatchDisassociateResourceRequestSchema,
  BatchDisassociateResourceResponseSchema,
} from '../components'

export const postXAmzTargetAWSFMS20180101BatchDisassociateResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource',
    description: 'Disassociates resources from a Firewall Manager resource set.',
    successDescription: 'Success',
  })
  .input(BatchDisassociateResourceRequestSchema)
  .output(BatchDisassociateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
