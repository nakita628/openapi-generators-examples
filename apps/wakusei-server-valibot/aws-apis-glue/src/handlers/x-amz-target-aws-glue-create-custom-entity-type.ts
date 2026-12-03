import { os } from '@orpc/server'
import {
  CreateCustomEntityTypeRequestSchema,
  CreateCustomEntityTypeResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueCreateCustomEntityType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateCustomEntityType',
    description:
      '<p>Creates a custom pattern that is used to detect sensitive data across the columns and rows of your structured data.</p> <p>Each custom pattern you create specifies a regular expression and an optional list of context words. If no context words are passed only a regular expression is checked.</p>',
    successDescription: 'Success',
  })
  .input(CreateCustomEntityTypeRequestSchema)
  .output(CreateCustomEntityTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
