import { os } from '@orpc/server'
import {
  AssociateSkillWithUsersRequestSchema,
  AssociateSkillWithUsersResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessAssociateSkillWithUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithUsers',
    description: 'Makes a private skill available for enrolled users to enable on their devices.',
    successDescription: 'Success',
  })
  .input(AssociateSkillWithUsersRequestSchema)
  .output(AssociateSkillWithUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
