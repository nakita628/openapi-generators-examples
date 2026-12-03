import { os } from '@orpc/server'
import { CreateSkillGroupRequestSchema, CreateSkillGroupResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessCreateSkillGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.CreateSkillGroup',
    description: 'Creates a skill group with a specified name and description.',
    successDescription: 'Success',
  })
  .input(CreateSkillGroupRequestSchema)
  .output(CreateSkillGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
