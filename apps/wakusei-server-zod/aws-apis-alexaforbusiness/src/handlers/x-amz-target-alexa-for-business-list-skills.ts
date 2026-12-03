import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      SkillGroupArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({ description: 'The ARN of the skill group for which to list enabled skills.' }),
        )
        .exactOptional(),
      EnablementType: z
        .intersection(
          EnablementTypeFilterSchema,
          z.any().meta({ description: "Whether the skill is enabled under the user's account." }),
        )
        .exactOptional(),
      SkillType: z
        .intersection(
          SkillTypeFilterSchema,
          z
            .any()
            .meta({
              description: 'Whether the skill is publicly available or is a private skill.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListSkillsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
