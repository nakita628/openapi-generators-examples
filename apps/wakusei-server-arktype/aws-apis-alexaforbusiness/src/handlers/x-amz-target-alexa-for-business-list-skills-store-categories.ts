import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListSkillsStoreCategoriesResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListSkillsStoreCategories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
    description: 'Lists all categories in the Alexa skill store.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListSkillsStoreCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
