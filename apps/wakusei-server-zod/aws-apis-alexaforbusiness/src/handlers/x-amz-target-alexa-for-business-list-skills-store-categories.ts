import { os } from '@orpc/server'
import * as z from 'zod'
import { ListSkillsStoreCategoriesResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessListSkillsStoreCategories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.ListSkillsStoreCategories',
    description: 'Lists all categories in the Alexa skill store.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListSkillsStoreCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
