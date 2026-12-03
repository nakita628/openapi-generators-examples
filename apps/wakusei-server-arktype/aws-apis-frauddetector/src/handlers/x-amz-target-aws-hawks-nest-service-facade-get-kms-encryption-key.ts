import { os } from '@orpc/server'
import { GetKMSEncryptionKeyResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeGetKMSEncryptionKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.GetKMSEncryptionKey',
    description:
      'Gets the encryption key if a KMS key has been specified to be used to encrypt content in Amazon Fraud Detector.',
    successDescription: 'Success',
  })
  .output(GetKMSEncryptionKeyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
