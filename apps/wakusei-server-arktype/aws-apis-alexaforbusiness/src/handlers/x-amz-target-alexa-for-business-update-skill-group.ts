import { os } from '@orpc/server'
import { UpdateSkillGroupRequestSchema, UpdateSkillGroupResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessUpdateSkillGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateSkillGroup',
    description: 'Updates skill group details by skill group ARN.',
    successDescription: 'Success',
  })
  .input(UpdateSkillGroupRequestSchema)
  .output(UpdateSkillGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
