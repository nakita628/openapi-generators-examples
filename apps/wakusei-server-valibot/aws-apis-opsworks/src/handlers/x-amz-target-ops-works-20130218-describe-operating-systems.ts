import { os } from '@orpc/server'
import { DescribeOperatingSystemsResponseSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DescribeOperatingSystems = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeOperatingSystems',
    description: 'Describes the operating systems that are supported by AWS OpsWorks Stacks.',
    successDescription: 'Success',
  })
  .output(DescribeOperatingSystemsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
