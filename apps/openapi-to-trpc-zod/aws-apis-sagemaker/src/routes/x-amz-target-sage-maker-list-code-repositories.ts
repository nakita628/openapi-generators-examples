import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CodeRepositoryNameContainsSchema,
  CodeRepositorySortBySchema,
  CodeRepositorySortOrderSchema,
  CreationTimeSchema,
  ListCodeRepositoriesOutputSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListCodeRepositoriesRouter = t.router({
  postXAmzTargetSageMakerListCodeRepositories: t.procedure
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
                  'A filter that returns only Git repositories that were created after the specified time.',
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
                  'A filter that returns only Git repositories that were created before the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Git repositories that were last modified after the specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only Git repositories that were last modified before the specified time.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            CodeRepositoryNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the Git repositories name. This filter returns only repositories whose name contains the specified string.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            CodeRepositorySortBySchema,
            z
              .any()
              .meta({
                description: 'The field to sort results by. The default is <code>Name</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            CodeRepositorySortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Ascending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCodeRepositoriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
