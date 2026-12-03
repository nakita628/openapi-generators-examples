import { os } from '@orpc/server'
import { PutKMSEncryptionKeyRequestSchema, PutKMSEncryptionKeyResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadePutKMSEncryptionKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.PutKMSEncryptionKey',
    description: 'Specifies the KMS key to be used to encrypt content in Amazon Fraud Detector.',
    successDescription: 'Success',
  })
  .input(PutKMSEncryptionKeyRequestSchema)
  .output(PutKMSEncryptionKeyResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
