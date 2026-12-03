import { os } from '@orpc/server'
import {
  DownloadDefaultKeyPairRequestSchema,
  DownloadDefaultKeyPairResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128DownloadDefaultKeyPair = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DownloadDefaultKeyPair',
    description:
      '<p>Downloads the regional Amazon Lightsail default key pair.</p> <p>This action also creates a Lightsail default key pair if a default key pair does not currently exist in the Amazon Web Services Region.</p>',
    successDescription: 'Success',
  })
  .input(DownloadDefaultKeyPairRequestSchema)
  .output(DownloadDefaultKeyPairResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
