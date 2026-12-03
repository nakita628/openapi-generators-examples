import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EndpointNameContainsSchema,
  EndpointSortKeySchema,
  EndpointStatusSchema,
  ListEndpointsOutputSchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListEndpointsRouter = t.router({
  postXAmzTargetSageMakerListEndpoints: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            EndpointSortKeySchema,
            z
              .any()
              .meta({
                description: 'Sorts the list of results. The default is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            OrderKeySchema,
            z
              .any()
              .meta({
                description: 'The sort order for results. The default is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
        NameContains: z
          .intersection(
            EndpointNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in endpoint names. This filter returns only endpoints whose name contains the specified string.',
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
                  'A filter that returns only endpoints that were created before the specified time (timestamp).',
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
                  'A filter that returns only endpoints with a creation time greater than or equal to the specified time (timestamp).',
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
                  ' A filter that returns only endpoints that were modified before the specified timestamp. ',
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
                  ' A filter that returns only endpoints that were modified after the specified timestamp. ',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            EndpointStatusSchema,
            z
              .any()
              .meta({
                description: ' A filter that returns only endpoints with the specified status.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEndpointsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
