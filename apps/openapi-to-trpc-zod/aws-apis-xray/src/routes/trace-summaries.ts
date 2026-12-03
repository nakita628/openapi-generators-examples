import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetTraceSummariesResultSchema,
  NullableDoubleSchema,
  SamplingStrategyNameSchema,
} from '../components'

const t = initTRPC.create()

export const TraceSummariesRouter = t.router({
  postTraceSummaries: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        StartTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The start of the time frame for which to retrieve traces.' }),
        EndTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end of the time frame for which to retrieve traces.' }),
        TimeRangeType: z
          .enum(['TraceId', 'Event'])
          .meta({
            description:
              'A parameter to indicate whether to query trace summaries by TraceId or Event time.',
          })
          .exactOptional(),
        Sampling: z
          .boolean()
          .meta({
            description:
              'Set to <code>true</code> to get summaries for only a subset of available traces.',
          })
          .exactOptional(),
        SamplingStrategy: z
          .object({
            Name: z
              .intersection(
                SamplingStrategyNameSchema,
                z.any().meta({ description: 'The name of a sampling rule.' }),
              )
              .exactOptional(),
            Value: z
              .intersection(
                NullableDoubleSchema,
                z.any().meta({ description: 'The value of a sampling rule.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The name and value of a sampling rule to apply to a trace summary.',
          })
          .exactOptional(),
        FilterExpression: z
          .string()
          .meta({
            description:
              'Specify a filter expression to retrieve trace summaries for services or requests that meet certain requirements.',
          })
          .exactOptional(),
      }),
    )
    .output(GetTraceSummariesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
