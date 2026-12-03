import { os } from '@orpc/server'
import { GetDecryptedAPIKeyRequestSchema, GetDecryptedAPIKeyResponseSchema } from '../components'

export const postXAmzTargetAWSWAF20190729GetDecryptedAPIKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey',
    description:
      'Returns your API key in decrypted form. Use this to check the token domains that you have defined for the key. ',
    successDescription: 'Success',
  })
  .input(GetDecryptedAPIKeyRequestSchema)
  .output(GetDecryptedAPIKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
