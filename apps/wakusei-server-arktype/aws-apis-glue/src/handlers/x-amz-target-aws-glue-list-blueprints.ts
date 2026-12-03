import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListBlueprintsResponseSchema, TagsMapSchema } from '../components'

export const postXAmzTargetAWSGlueListBlueprints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListBlueprints',
    description: 'Lists all the blueprint names in an account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Tags?': type(TagsMapSchema).and(
        type('unknown').describe('Filters the list by an Amazon Web Services resource tag.'),
      ),
    }),
  )
  .output(ListBlueprintsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
