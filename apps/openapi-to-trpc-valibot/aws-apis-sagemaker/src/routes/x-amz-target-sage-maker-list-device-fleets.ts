import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListDeviceFleetsResponseSchema,
  ListDeviceFleetsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListDeviceFleetsRouter = t.router({
  postXAmzTargetSageMakerListDeviceFleets: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('Filter fleets where packaging job was created after specified time.'),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filter fleets where the edge packaging job was created before specified time.',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(v.any(), v.description('Select fleets where the job was updated after X')),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(v.any(), v.description('Select fleets where the job was updated before X')),
          ]),
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description('Filter for fleets containing this name in their fleet device name.'),
            ),
          ]),
          SortBy: v.intersect([
            ListDeviceFleetsSortBySchema,
            v.pipe(v.any(), v.description('The column to sort by.')),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(v.any(), v.description('What direction to sort in.')),
          ]),
        }),
      ),
    )
    .output(ListDeviceFleetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
