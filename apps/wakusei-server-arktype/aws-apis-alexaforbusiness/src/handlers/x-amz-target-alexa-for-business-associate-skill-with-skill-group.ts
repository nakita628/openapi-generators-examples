import { os } from '@orpc/server'
import {
  AssociateSkillWithSkillGroupRequestSchema,
  AssociateSkillWithSkillGroupResponseSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessAssociateSkillWithSkillGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.AssociateSkillWithSkillGroup',
    description: 'Associates a skill with a skill group.',
    successDescription: 'Success',
  })
  .input(AssociateSkillWithSkillGroupRequestSchema)
  .output(AssociateSkillWithSkillGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
