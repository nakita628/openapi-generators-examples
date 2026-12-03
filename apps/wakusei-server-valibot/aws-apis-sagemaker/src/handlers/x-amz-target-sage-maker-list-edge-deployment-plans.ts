import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Selects edge deployment plans created after this time.')),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Selects edge deployment plans created before this time.')),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Selects edge deployment plans that were last updated after this time.'),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Selects edge deployment plans that were last updated before this time.'),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description('Selects edge deployment plans with names containing this name.'),
          ),
        ]),
      ),
      DeviceFleetNameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Selects edge deployment plans with a device fleet name containing this name.',
            ),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ListEdgeDeploymentPlansSortBySchema,
          v.pipe(
            v.any(),
            v.description(
              'The column by which to sort the edge deployment plans. Can be one of <code>NAME</code>, <code>DEVICEFLEETNAME</code>, <code>CREATIONTIME</code>, <code>LASTMODIFIEDTIME</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description('The direction of the sorting (ascending or descending).')),
        ]),
      ),
    }),
  )
  .output(ListEdgeDeploymentPlansResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
