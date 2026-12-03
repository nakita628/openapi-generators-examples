import { os } from '@orpc/server'
import {
  DeleteRoomSkillParameterRequestSchema,
  DeleteRoomSkillParameterResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDeleteRoomSkillParameter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteRoomSkillParameter',
    description: 'Deletes room skill parameter details by room, skill, and parameter key ID.',
    successDescription: 'Success',
  })
  .input(DeleteRoomSkillParameterRequestSchema)
  .output(DeleteRoomSkillParameterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
