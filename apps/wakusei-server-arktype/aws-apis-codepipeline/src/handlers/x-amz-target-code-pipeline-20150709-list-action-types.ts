import { os } from '@orpc/server'
import { type } from 'arktype'
import { AWSRegionNameSchema, ActionOwnerSchema, ListActionTypesOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709ListActionTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.ListActionTypes',
    description: 'Gets a summary of all CodePipeline action types associated with your account.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      'actionOwnerFilter?': type(ActionOwnerSchema).and(
        type('unknown').describe(
          'Filters the list of action types to those created by a specified entity.',
        ),
      ),
      'regionFilter?': type(AWSRegionNameSchema).and(
        type('unknown').describe('The Region to filter on for the list of action types.'),
      ),
    }),
  )
  .output(ListActionTypesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
