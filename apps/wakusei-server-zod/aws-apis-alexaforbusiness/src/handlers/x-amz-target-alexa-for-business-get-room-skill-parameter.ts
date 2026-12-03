import { os } from '@orpc/server'
import {
  GetRoomSkillParameterRequestSchema,
  GetRoomSkillParameterResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessGetRoomSkillParameter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetRoomSkillParameter',
    description: 'Gets room skill parameter details by room, skill, and parameter key ARN.',
    successDescription: 'Success',
  })
  .input(GetRoomSkillParameterRequestSchema)
  .output(GetRoomSkillParameterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
