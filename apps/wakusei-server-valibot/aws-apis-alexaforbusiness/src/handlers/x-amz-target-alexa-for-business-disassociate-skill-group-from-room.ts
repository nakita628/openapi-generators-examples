import { os } from '@orpc/server'
import {
  DisassociateSkillGroupFromRoomRequestSchema,
  DisassociateSkillGroupFromRoomResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDisassociateSkillGroupFromRoom = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillGroupFromRoom',
    description:
      'Disassociates a skill group from a specified room. This disables all skills in the skill group on all devices in the room.',
    successDescription: 'Success',
  })
  .input(DisassociateSkillGroupFromRoomRequestSchema)
  .output(DisassociateSkillGroupFromRoomResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
