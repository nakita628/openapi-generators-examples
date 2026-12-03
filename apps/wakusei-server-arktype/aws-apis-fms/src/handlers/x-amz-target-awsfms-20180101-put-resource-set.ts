import { os } from '@orpc/server'
import { PutResourceSetRequestSchema, PutResourceSetResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101PutResourceSet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.PutResourceSet',
    description:
      '<p>Creates the resource set.</p> <p>An Firewall Manager resource set defines the resources to import into an Firewall Manager policy from another Amazon Web Services service.</p>',
    successDescription: 'Success',
  })
  .input(PutResourceSetRequestSchema)
  .output(PutResourceSetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
