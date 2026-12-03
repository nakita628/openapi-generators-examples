import { os } from '@orpc/server'
import {
  PutSkillAuthorizationRequestSchema,
  PutSkillAuthorizationResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessPutSkillAuthorization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.PutSkillAuthorization',
    description:
      "Links a user's account to a third-party skill provider. If this API operation is called by an assumed IAM role, the skill being linked must be a private skill. Also, the skill must be owned by the AWS account that assumed the IAM role.",
    successDescription: 'Success',
  })
  .input(PutSkillAuthorizationRequestSchema)
  .output(PutSkillAuthorizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
