import { os } from '@orpc/server'
import {
  DeregisterCertificateRequestSchema,
  DeregisterCertificateResultSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DeregisterCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DeregisterCertificate',
    description:
      'Deletes from the system the certificate that was registered for secure LDAP or client certificate authentication.',
    successDescription: 'Success',
  })
  .input(DeregisterCertificateRequestSchema)
  .output(DeregisterCertificateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
