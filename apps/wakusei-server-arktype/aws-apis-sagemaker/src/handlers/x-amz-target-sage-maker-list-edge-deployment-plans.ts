import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListEdgeDeploymentPlansResponseSchema,
  ListEdgeDeploymentPlansSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListEdgeDeploymentPlans = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListEdgeDeploymentPlans',
    description: 'Lists all edge deployment plans.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe('Selects edge deployment plans created after this time.'),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe('Selects edge deployment plans created before this time.'),
      ),
      'LastModifiedTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'Selects edge deployment plans that were last updated after this time.',
        ),
      ),
      'LastModifiedTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'Selects edge deployment plans that were last updated before this time.',
        ),
      ),
      'NameContains?': type(NameContainsSchema).and(
        type('unknown').describe('Selects edge deployment plans with names containing this name.'),
      ),
      'DeviceFleetNameContains?': type(NameContainsSchema).and(
        type('unknown').describe(
          'Selects edge deployment plans with a device fleet name containing this name.',
        ),
      ),
      'SortBy?': type(ListEdgeDeploymentPlansSortBySchema).and(
        type('unknown').describe(
          'The column by which to sort the edge deployment plans. Can be one of <code>NAME</code>, <code>DEVICEFLEETNAME</code>, <code>CREATIONTIME</code>, <code>LASTMODIFIEDTIME</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe('The direction of the sorting (ascending or descending).'),
      ),
    }),
  )
  .output(ListEdgeDeploymentPlansResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
