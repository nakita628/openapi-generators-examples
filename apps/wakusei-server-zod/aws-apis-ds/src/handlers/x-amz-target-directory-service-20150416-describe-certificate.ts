import { os } from '@orpc/server'
import { DescribeCertificateRequestSchema, DescribeCertificateResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DescribeCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeCertificate',
    description:
      'Displays information about the certificate registered for secure LDAP or client certificate authentication.',
    successDescription: 'Success',
  })
  .input(DescribeCertificateRequestSchema)
  .output(DescribeCertificateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
