import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      SkillGroupArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description('The ARN of the skill group for which to list enabled skills.'),
          ),
        ]),
      ),
      EnablementType: v.optional(
        v.intersect([
          EnablementTypeFilterSchema,
          v.pipe(v.any(), v.description("Whether the skill is enabled under the user's account.")),
        ]),
      ),
      SkillType: v.optional(
        v.intersect([
          SkillTypeFilterSchema,
          v.pipe(
            v.any(),
            v.description('Whether the skill is publicly available or is a private skill.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListSkillsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
