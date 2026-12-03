import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ArnSchema,
  EnablementTypeFilterSchema,
  ListSkillsResponseSchema,
  SkillTypeFilterSchema,
} from '../components'

export const postXAmzTargetAlexaForBusinessListSkills = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSkills',
    description: 'Lists all enabled skills in a specific skill group.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'SkillGroupArn?': type(ArnSchema).and(
        type('unknown').describe('The ARN of the skill group for which to list enabled skills.'),
      ),
      'EnablementType?': type(EnablementTypeFilterSchema).and(
        type('unknown').describe("Whether the skill is enabled under the user's account."),
      ),
      'SkillType?': type(SkillTypeFilterSchema).and(
        type('unknown').describe('Whether the skill is publicly available or is a private skill.'),
      ),
    }),
  )
  .output(ListSkillsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
