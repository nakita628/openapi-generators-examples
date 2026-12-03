import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ExperimentEntityNameSchema,
  ListTrialsResponseSchema,
  SortOrderSchema,
  SortTrialsBySchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListTrialsRouter = t.router({
  postXAmzTargetSageMakerListTrials: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ExperimentName: z
          .intersection(
            ExperimentEntityNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only trials that are part of the specified experiment.',
              }),
          )
          .exactOptional(),
        TrialComponentName: z
          .intersection(
            ExperimentEntityNameSchema,
            z
              .any()
              .meta({
                description:
                  'A filter that returns only trials that are associated with the specified trial component.',
              }),
          )
          .exactOptional(),
        CreatedAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only trials created after the specified time.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only trials created before the specified time.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortTrialsBySchema,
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
    .output(ListTrialsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
