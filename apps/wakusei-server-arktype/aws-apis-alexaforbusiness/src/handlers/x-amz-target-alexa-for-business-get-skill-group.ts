import { os } from '@orpc/server'
import { GetSkillGroupRequestSchema, GetSkillGroupResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessGetSkillGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetSkillGroup',
    description: 'Gets skill group details by skill group ARN.',
    successDescription: 'Success',
  })
  .input(GetSkillGroupRequestSchema)
  .output(GetSkillGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
