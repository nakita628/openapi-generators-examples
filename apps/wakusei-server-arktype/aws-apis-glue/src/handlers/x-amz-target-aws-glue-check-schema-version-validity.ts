import { os } from '@orpc/server'
import {
  CheckSchemaVersionValidityInputSchema,
  CheckSchemaVersionValidityResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueCheckSchemaVersionValidity = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CheckSchemaVersionValidity',
    description:
      'Validates the supplied schema. This call has no side effects, it simply validates using the supplied schema using <code>DataFormat</code> as the format. Since it does not take a schema set name, no compatibility checks are performed.',
    successDescription: 'Success',
  })
  .input(CheckSchemaVersionValidityInputSchema)
  .output(CheckSchemaVersionValidityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
