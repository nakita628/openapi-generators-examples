import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetInsightSummariesResultSchema, InsightStateSchema } from '../components'

export const postInsightSummaries = os
  .route({
    method: 'POST',
    path: '/InsightSummaries',
    description:
      'Retrieves the summaries of all insights in the specified group matching the provided filter values.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      States: v.optional(
        v.pipe(
          v.pipe(v.array(InsightStateSchema), v.minLength(0), v.maxLength(1)),
          v.description('The list of insight states. '),
        ),
      ),
      GroupARN: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
          v.description(
            "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
          ),
        ),
      ),
      GroupName: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description("The name of the group. Required if the GroupARN isn't provided."),
        ),
      ),
      StartTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
        ),
      ),
      EndTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
        ),
      ),
    }),
  )
  .output(GetInsightSummariesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
