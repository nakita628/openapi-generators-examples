import { os } from '@orpc/server'
import { ShareDirectoryRequestSchema, ShareDirectoryResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ShareDirectory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ShareDirectory',
    description:
      '<p>Shares a specified directory (<code>DirectoryId</code>) in your Amazon Web Services account (directory owner) with another Amazon Web Services account (directory consumer). With this operation you can use your directory from any Amazon Web Services account and from any Amazon VPC within an Amazon Web Services Region.</p> <p>When you share your Managed Microsoft AD directory, Directory Service creates a shared directory in the directory consumer account. This shared directory contains the metadata to provide access to the directory within the directory owner account. The shared directory is visible in all VPCs in the directory consumer account.</p> <p>The <code>ShareMethod</code> parameter determines whether the specified directory can be shared between Amazon Web Services accounts inside the same Amazon Web Services organization (<code>ORGANIZATIONS</code>). It also determines whether you can share the directory with any other Amazon Web Services account either inside or outside of the organization (<code>HANDSHAKE</code>).</p> <p>The <code>ShareNotes</code> parameter is only used when <code>HANDSHAKE</code> is called, which sends a directory sharing request to the directory consumer. </p>',
    successDescription: 'Success',
  })
  .input(ShareDirectoryRequestSchema)
  .output(ShareDirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
