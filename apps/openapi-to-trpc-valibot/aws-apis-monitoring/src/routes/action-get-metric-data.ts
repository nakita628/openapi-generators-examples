import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetMetricDataLabelTimezoneSchema, MetricDataQuerySchema } from '../components'

const t = initTRPC.create()

export const ActionGetMetricDataRouter = t.router({
  getActionGetMetricData: t.procedure
    .input(
      v.object({
        MetricDataQueries: v.array(MetricDataQuerySchema),
        StartTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        EndTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        NextToken: v.optional(v.string()),
        ScanBy: v.optional(v.picklist(['TimestampDescending', 'TimestampAscending'])),
        MaxDatapoints: v.optional(v.pipe(v.number(), v.integer())),
        LabelOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Timezone: v.intersect([
                  GetMetricDataLabelTimezoneSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The time zone to use for metric data return in this operation. The format is <code>+</code> or <code>-</code> followed by four digits. The first two digits indicate the number of hours ahead or behind of UTC, and the final two digits are the number of minutes. For example, +0130 indicates a time zone that is 1 hour and 30 minutes ahead of UTC. The default is +0000. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              '<p>This structure includes the <code>Timezone</code> parameter, which you can use to specify your time zone so that the labels that are associated with returned metrics display the correct time for your time zone. </p> <p>The <code>Timezone</code> value affects a label only if you have a time-based dynamic expression in the label. For more information about dynamic expressions in labels, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/graph-dynamic-labels.html">Using Dynamic Labels</a>.</p>',
            ),
          ),
        ),
        Action: v.literal('GetMetricData'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetMetricData: t.procedure
    .input(
      v.object({
        MaxDatapoints: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetMetricData'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
