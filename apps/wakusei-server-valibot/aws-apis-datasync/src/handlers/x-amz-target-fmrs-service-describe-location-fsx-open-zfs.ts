import { os } from '@orpc/server'
import {
  DescribeLocationFsxOpenZfsRequestSchema,
  DescribeLocationFsxOpenZfsResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationFsxOpenZfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationFsxOpenZfs',
    description:
      "<p>Provides details about how an DataSync location for an Amazon FSx for OpenZFS file system is configured.</p> <note> <p>Response elements related to <code>SMB</code> aren't supported with the <code>DescribeLocationFsxOpenZfs</code> operation.</p> </note>",
    successDescription: 'Success',
  })
  .input(DescribeLocationFsxOpenZfsRequestSchema)
  .output(DescribeLocationFsxOpenZfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
