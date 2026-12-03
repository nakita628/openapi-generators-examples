import { os } from '@orpc/server'
import { VerifyTrustRequestSchema, VerifyTrustResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416VerifyTrust = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.VerifyTrust',
    description:
      '<p>Directory Service for Microsoft Active Directory allows you to configure and verify trust relationships.</p> <p>This action verifies a trust relationship between your Managed Microsoft AD directory and an external domain.</p>',
    successDescription: 'Success',
  })
  .input(VerifyTrustRequestSchema)
  .output(VerifyTrustResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
