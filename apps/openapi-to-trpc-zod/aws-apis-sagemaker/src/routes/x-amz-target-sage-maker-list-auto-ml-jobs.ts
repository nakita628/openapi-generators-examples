import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutoMLJobStatusSchema,
  AutoMLNameContainsSchema,
  AutoMLSortBySchema,
  AutoMLSortOrderSchema,
  ListAutoMLJobsResponseSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListAutoMLJobsRouter = t.router({
  postXAmzTargetSageMakerListAutoMLJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for time.' }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for time.' }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for time.' }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for time.' }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            AutoMLNameContainsSchema,
            z
              .any()
              .meta({ description: 'Request a list of jobs, using a search filter for name.' }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            AutoMLJobStatusSchema,
            z.any().meta({ description: 'Request a list of jobs, using a filter for status.' }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            AutoMLSortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order for the results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            AutoMLSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The parameter by which to sort the results. The default is <code>Name</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListAutoMLJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
