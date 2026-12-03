import { os } from '@orpc/server'
import { RejectSkillRequestSchema, RejectSkillResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessRejectSkill = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.RejectSkill',
    description:
      "Disassociates a skill from the organization under a user's AWS account. If the skill is a private skill, it moves to an AcceptStatus of PENDING. Any private or public skill that is rejected can be added later by calling the ApproveSkill API. ",
    successDescription: 'Success',
  })
  .input(RejectSkillRequestSchema)
  .output(RejectSkillResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
