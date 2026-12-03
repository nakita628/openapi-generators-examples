import { os } from '@orpc/server'
import { RegisterCertificateRequestSchema, RegisterCertificateResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416RegisterCertificate = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.RegisterCertificate',
    description: 'Registers a certificate for a secure LDAP or client certificate authentication.',
    successDescription: 'Success',
  })
  .input(RegisterCertificateRequestSchema)
  .output(RegisterCertificateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
