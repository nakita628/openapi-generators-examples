import { os } from '@orpc/server'
import {
  DisassociateSkillFromSkillGroupRequestSchema,
  DisassociateSkillFromSkillGroupResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessDisassociateSkillFromSkillGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DisassociateSkillFromSkillGroup',
    description: 'Disassociates a skill from a skill group.',
    successDescription: 'Success',
  })
  .input(DisassociateSkillFromSkillGroupRequestSchema)
  .output(DisassociateSkillFromSkillGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
