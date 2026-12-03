import { os } from '@orpc/server'
import { GetViolationDetailsRequestSchema, GetViolationDetailsResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101GetViolationDetails = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.GetViolationDetails',
    description:
      'Retrieves violations for a resource based on the specified Firewall Manager policy and Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(GetViolationDetailsRequestSchema)
  .output(GetViolationDetailsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
