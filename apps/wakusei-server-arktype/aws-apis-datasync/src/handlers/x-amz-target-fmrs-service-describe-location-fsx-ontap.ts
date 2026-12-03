import { os } from '@orpc/server'
import {
  DescribeLocationFsxOntapRequestSchema,
  DescribeLocationFsxOntapResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceDescribeLocationFsxOntap = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.DescribeLocationFsxOntap',
    description:
      "<p>Provides details about how an DataSync location for an Amazon FSx for NetApp ONTAP file system is configured.</p> <note> <p>If your location uses SMB, the <code>DescribeLocationFsxOntap</code> operation doesn't actually return a <code>Password</code>.</p> </note>",
    successDescription: 'Success',
  })
  .input(DescribeLocationFsxOntapRequestSchema)
  .output(DescribeLocationFsxOntapResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
