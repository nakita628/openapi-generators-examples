import { os } from '@orpc/server'
import {
  DescribeOrganizationRequestSchema,
  DescribeOrganizationResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDescribeOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DescribeOrganization',
    description:
      'Provides more information regarding a given organization based on its identifier.',
    successDescription: 'Success',
  })
  .input(DescribeOrganizationRequestSchema)
  .output(DescribeOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
