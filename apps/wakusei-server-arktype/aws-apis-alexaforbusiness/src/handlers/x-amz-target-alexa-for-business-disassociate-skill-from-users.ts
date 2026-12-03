import { os } from '@orpc/server'
import {
  DisassociateSkillFromUsersRequestSchema,
  DisassociateSkillFromUsersResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDisassociateSkillFromUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromUsers',
    description:
      'Makes a private skill unavailable for enrolled users and prevents them from enabling it on their devices.',
    successDescription: 'Success',
  })
  .input(DisassociateSkillFromUsersRequestSchema)
  .output(DisassociateSkillFromUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
