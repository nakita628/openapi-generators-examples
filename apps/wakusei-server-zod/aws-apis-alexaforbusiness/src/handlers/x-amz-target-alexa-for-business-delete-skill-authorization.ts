import { os } from '@orpc/server'
import {
  DeleteSkillAuthorizationRequestSchema,
  DeleteSkillAuthorizationResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDeleteSkillAuthorization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteSkillAuthorization',
    description: 'Unlinks a third-party account from a skill.',
    successDescription: 'Success',
  })
  .input(DeleteSkillAuthorizationRequestSchema)
  .output(DeleteSkillAuthorizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
