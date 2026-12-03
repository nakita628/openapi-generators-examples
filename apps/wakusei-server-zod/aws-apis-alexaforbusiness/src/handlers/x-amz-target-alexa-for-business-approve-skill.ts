import { os } from '@orpc/server'
import { ApproveSkillRequestSchema, ApproveSkillResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessApproveSkill = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ApproveSkill',
    description:
      "Associates a skill with the organization under the customer's AWS account. If a skill is private, the user implicitly accepts access to this skill during enablement.",
    successDescription: 'Success',
  })
  .input(ApproveSkillRequestSchema)
  .output(ApproveSkillResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
