import { os } from '@orpc/server'
import { ListTagsForResourceInputSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetAWSCognitoIdentityServiceListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSCognitoIdentityService.ListTagsForResource',
    description:
      '<p>Lists the tags that are assigned to an Amazon Cognito identity pool.</p> <p>A tag is a label that you can apply to identity pools to categorize and manage them in different ways, such as by purpose, owner, environment, or other criteria.</p> <p>You can use this action up to 10 times per second, per account.</p>',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceInputSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
