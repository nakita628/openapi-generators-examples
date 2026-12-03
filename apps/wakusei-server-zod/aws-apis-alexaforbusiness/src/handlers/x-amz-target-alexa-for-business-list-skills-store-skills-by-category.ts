import { os } from '@orpc/server'
import * as z from 'zod'
import { CategoryIdSchema, ListSkillsStoreSkillsByCategoryResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListSkillsStoreSkillsByCategory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreSkillsByCategory',
    description: 'Lists all skills in the Alexa skill store by category.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CategoryId: z.intersection(
        CategoryIdSchema,
        z
          .any()
          .meta({
            description:
              'The category ID for which the skills are being retrieved from the skill store.',
          }),
      ),
    }),
  )
  .output(ListSkillsStoreSkillsByCategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
