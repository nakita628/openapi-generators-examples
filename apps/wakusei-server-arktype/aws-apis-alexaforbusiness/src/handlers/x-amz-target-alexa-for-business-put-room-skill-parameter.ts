import { os } from '@orpc/server'
import {
  PutRoomSkillParameterRequestSchema,
  PutRoomSkillParameterResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessPutRoomSkillParameter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.PutRoomSkillParameter',
    description:
      'Updates room skill parameter details by room, skill, and parameter key ID. Not all skills have a room skill parameter.',
    successDescription: 'Success',
  })
  .input(PutRoomSkillParameterRequestSchema)
  .output(PutRoomSkillParameterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
