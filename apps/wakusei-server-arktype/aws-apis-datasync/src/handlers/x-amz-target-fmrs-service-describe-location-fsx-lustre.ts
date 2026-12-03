import { os } from '@orpc/server'
import {
  DescribeLocationFsxLustreRequestSchema,
  DescribeLocationFsxLustreResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationFsxLustre = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationFsxLustre',
    description:
      'Provides details about how an DataSync location for an Amazon FSx for Lustre file system is configured.',
    successDescription: 'Success',
  })
  .input(DescribeLocationFsxLustreRequestSchema)
  .output(DescribeLocationFsxLustreResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
