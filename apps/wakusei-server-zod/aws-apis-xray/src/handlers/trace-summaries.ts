import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetTraceSummariesResultSchema,
  NullableDoubleSchema,
  SamplingStrategyNameSchema,
} from '../components'

export const postTraceSummaries = os
  .route({
    method: 'POST',
    path: '/TraceSummaries',
    description:
      '<p>Retrieves IDs and annotations for traces available for a specified time frame using an optional filter. To get the full traces, pass the trace IDs to <code>BatchGetTraces</code>.</p> <p>A filter expression can target traced requests that hit specific service nodes or edges, have errors, or come from a known user. For example, the following filter expression targets traces that pass through <code>api.example.com</code>:</p> <p> <code>service("api.example.com")</code> </p> <p>This filter expression finds traces that have an annotation named <code>account</code> with the value <code>12345</code>:</p> <p> <code>annotation.account = "12345"</code> </p> <p>For a full list of indexed fields and keywords that you can use in filter expressions, see <a href="https://docs.aws.amazon.com/xray/latest/devguide/xray-console-filters.html">Using Filter Expressions</a> in the <i>Amazon Web Services X-Ray Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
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
        .meta({ description: 'The name and value of a sampling rule to apply to a trace summary.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
