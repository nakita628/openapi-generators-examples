import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EndpointConfigNameContainsSchema,
  EndpointConfigSortKeySchema,
  ListEndpointConfigsOutputSchema,
  OrderKeySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListEndpointConfigsRouter = t.router({
  postXAmzTargetSageMakerListEndpointConfigs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        SortBy: z
          .intersection(
            EndpointConfigSortKeySchema,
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
            EndpointConfigNameContainsSchema,
            z
              .any()
              .meta({
                description:
                  'A string in the endpoint configuration name. This filter returns only endpoint configurations whose name contains the specified string. ',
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
                  'A filter that returns only endpoint configurations created before the specified time (timestamp).',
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
                  'A filter that returns only endpoint configurations with a creation time greater than or equal to the specified time (timestamp).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEndpointConfigsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
