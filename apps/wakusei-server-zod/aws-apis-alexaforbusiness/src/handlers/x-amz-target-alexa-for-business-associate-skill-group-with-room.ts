import { os } from '@orpc/server'
import {
  AssociateSkillGroupWithRoomRequestSchema,
  AssociateSkillGroupWithRoomResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessAssociateSkillGroupWithRoom = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.AssociateSkillGroupWithRoom',
    description:
      'Associates a skill group with a given room. This enables all skills in the associated skill group on all devices in the room.',
    successDescription: 'Success',
  })
  .input(AssociateSkillGroupWithRoomRequestSchema)
  .output(AssociateSkillGroupWithRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
