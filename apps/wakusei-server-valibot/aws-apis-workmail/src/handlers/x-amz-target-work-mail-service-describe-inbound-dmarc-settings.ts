import { os } from '@orpc/server'
import {
  DescribeInboundDmarcSettingsRequestSchema,
  DescribeInboundDmarcSettingsResponseSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceDescribeInboundDmarcSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings',
    description: 'Lists the settings in a DMARC policy for a specified organization.',
    successDescription: 'Success',
  })
  .input(DescribeInboundDmarcSettingsRequestSchema)
  .output(DescribeInboundDmarcSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
