import { os } from '@orpc/server'
import { type } from 'arktype'
import { CategoryIdSchema, ListSkillsStoreSkillsByCategoryResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
    description: 'Lists all skills in the Alexa skill store by category.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      CategoryId: type(CategoryIdSchema).and(
        type('unknown').describe(
          'The category ID for which the skills are being retrieved from the skill store.',
        ),
      ),
    }),
  )
  .output(ListSkillsStoreSkillsByCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
