import { os } from '@orpc/server'
import * as v from 'valibot'
import { CategoryIdSchema, ListSkillsStoreSkillsByCategoryResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
    description: 'Lists all skills in the Alexa skill store by category.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CategoryId: v.intersect([
        CategoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The category ID for which the skills are being retrieved from the skill store.',
          ),
        ),
      ]),
    }),
  )
  .output(ListSkillsStoreSkillsByCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
