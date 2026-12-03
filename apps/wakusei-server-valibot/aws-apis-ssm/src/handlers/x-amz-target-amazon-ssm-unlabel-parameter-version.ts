import { os } from '@orpc/server'
import {
  UnlabelParameterVersionRequestSchema,
  UnlabelParameterVersionResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMUnlabelParameterVersion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UnlabelParameterVersion',
    description: 'Remove a label or labels from a parameter.',
    successDescription: 'Success',
  })
  .input(UnlabelParameterVersionRequestSchema)
  .output(UnlabelParameterVersionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
