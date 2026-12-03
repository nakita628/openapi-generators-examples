import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListExperimentsResponseSchema,
  SortExperimentsBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListExperimentsRouter = t.router({
  postXAmzTargetSageMakerListExperiments: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only experiments created after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only experiments created before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortExperimentsBySchema,
            z
              .any()
              .meta({
                description:
                  'The property used to sort results. The default value is <code>CreationTime</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description: 'The sort order. The default value is <code>Descending</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListExperimentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
