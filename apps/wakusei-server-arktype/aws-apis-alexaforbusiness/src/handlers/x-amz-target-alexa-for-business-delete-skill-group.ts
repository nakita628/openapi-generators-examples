import { os } from '@orpc/server'
import { DeleteSkillGroupRequestSchema, DeleteSkillGroupResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessDeleteSkillGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteSkillGroup',
    description: 'Deletes a skill group by skill group ARN.',
    successDescription: 'Success',
  })
  .input(DeleteSkillGroupRequestSchema)
  .output(DeleteSkillGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
