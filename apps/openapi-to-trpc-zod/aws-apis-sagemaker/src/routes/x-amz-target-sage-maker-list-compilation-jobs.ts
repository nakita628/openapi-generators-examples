import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CompilationJobStatusSchema,
  CreationTimeSchema,
  LastModifiedTimeSchema,
  ListCompilationJobsResponseSchema,
  ListCompilationJobsSortBySchema,
  NameContainsSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListCompilationJobsRouter = t.router({
  postXAmzTargetSageMakerListCompilationJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreationTimeAfter: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs that were created after a specified time. ',
              }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            CreationTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs that were created before a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs that were modified after a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            LastModifiedTimeSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs that were modified before a specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            NameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns the model compilation jobs whose name contains a specified string.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            CompilationJobStatusSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that retrieves model compilation jobs with a specific <code>CompilationJobStatus</code> status.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            ListCompilationJobsSortBySchema,
            z
              .any()
              .meta({
                description:
                  'The field by which to sort results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCompilationJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
