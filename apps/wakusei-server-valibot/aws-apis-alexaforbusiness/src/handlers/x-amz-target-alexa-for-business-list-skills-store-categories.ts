import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListSkillsStoreCategoriesResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListSkillsStoreCategories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
    description: 'Lists all categories in the Alexa skill store.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListSkillsStoreCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
