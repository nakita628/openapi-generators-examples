import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListDeviceFleetsResponseSchema,
  ListDeviceFleetsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListDeviceFleets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListDeviceFleets',
    description: 'Returns a list of devices in the fleet.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('Filter fleets where packaging job was created after specified time.'),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filter fleets where the edge packaging job was created before specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Select fleets where the job was updated after X')),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Select fleets where the job was updated before X')),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description('Filter for fleets containing this name in their fleet device name.'),
          ),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          ListDeviceFleetsSortBySchema,
          v.pipe(v.any(), v.description('The column to sort by.')),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(v.any(), v.description('What direction to sort in.')),
        ]),
      ),
    }),
  )
  .output(ListDeviceFleetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
