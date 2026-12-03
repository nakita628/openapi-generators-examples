import { os } from '@orpc/server'
import {
  DescribeLocationFsxWindowsRequestSchema,
  DescribeLocationFsxWindowsResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationFsxWindows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationFsxWindows',
    description:
      'Returns metadata about an Amazon FSx for Windows File Server location, such as information about its path.',
    successDescription: 'Success',
  })
  .input(DescribeLocationFsxWindowsRequestSchema)
  .output(DescribeLocationFsxWindowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
