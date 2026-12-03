import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'Filter fleets where packaging job was created after specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'Filter fleets where the edge packaging job was created before specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Select fleets where the job was updated after X' }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Select fleets where the job was updated before X' }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description: 'Filter for fleets containing this name in their fleet device name.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListDeviceFleetsSortBySchema,
            z.any().meta({ description: 'The column to sort by.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z.any().meta({ description: 'What direction to sort in.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDeviceFleetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
