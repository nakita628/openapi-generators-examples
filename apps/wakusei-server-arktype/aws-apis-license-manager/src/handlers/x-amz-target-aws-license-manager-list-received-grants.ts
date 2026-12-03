import { os } from '@orpc/server'
import { ListReceivedGrantsRequestSchema, ListReceivedGrantsResponseSchema } from '../components'

export const postXAmzTargetAWSLicenseManagerListReceivedGrants = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLicenseManager.ListReceivedGrants',
    description:
      'Lists grants that are received. Received grants are grants created while specifying the recipient as this Amazon Web Services account, your organization, or an organizational unit (OU) to which this member account belongs.',
    successDescription: 'Success',
  })
  .input(ListReceivedGrantsRequestSchema)
  .output(ListReceivedGrantsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
