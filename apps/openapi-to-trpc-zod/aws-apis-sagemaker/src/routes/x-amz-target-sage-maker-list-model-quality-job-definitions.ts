import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EndpointNameSchema,
  ListModelQualityJobDefinitionsResponseSchema,
  MonitoringJobDefinitionSortKeySchema,
  NameContainsSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelQualityJobDefinitionsRouter = t.router({
  postXAmzTargetSageMakerListModelQualityJobDefinitions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EndpointName: z
          .intersection(
            EndpointNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model quality monitoring job definitions that are associated with the specified endpoint.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            MonitoringJobDefinitionSortKeySchema,
            z
              .any()
              .meta({
                description:
                  'The field to sort results by. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Descending</code>.',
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
                  'A string in the transform job name. This filter returns only model quality monitoring job definitions whose name contains the specified string.',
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
                  'A filter that returns only model quality monitoring job definitions created before the specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only model quality monitoring job definitions created after the specified time.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListModelQualityJobDefinitionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
