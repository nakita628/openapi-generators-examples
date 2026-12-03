import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListCallAnalyticsCategoriesResponseSchema } from '../components'

export const postXAmzTargetTranscribeListCallAnalyticsCategories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Transcribe.ListCallAnalyticsCategories',
    description:
      '<p>Provides a list of Call Analytics categories, including all rules that make up each category.</p> <p>To get detailed information about a specific Call Analytics category, use the operation.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListCallAnalyticsCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
