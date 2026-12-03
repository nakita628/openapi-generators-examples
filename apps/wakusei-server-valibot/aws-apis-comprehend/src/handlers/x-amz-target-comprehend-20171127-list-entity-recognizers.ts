import { os } from '@orpc/server'
import * as v from 'valibot'
import { EntityRecognizerFilterSchema, ListEntityRecognizersResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127ListEntityRecognizers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListEntityRecognizers',
    description:
      '<p>Gets a list of the properties of all entity recognizers that you created, including recognizers currently in training. Allows you to filter the list of recognizers based on criteria such as status and submission time. This call returns up to 500 entity recognizers in the list, with a default number of 100 recognizers in the list.</p> <p>The results of this list are not in any particular order. Please get the list and sort locally if needed.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filter: v.optional(
        v.intersect([
          EntityRecognizerFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filters the list of entities returned. You can filter on <code>Status</code>, <code>SubmitTimeBefore</code>, or <code>SubmitTimeAfter</code>. You can only set one filter at a time.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListEntityRecognizersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
