import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetFindingsReportAccountSummaryResponseSchema,
  GetRecommendationsResponseSchema,
  ListFindingsReportsResponseSchema,
  SubmitFeedbackResponseSchema,
} from '../components'

const t = initTRPC.create()

export const internalRouter = t.router({
  getInternalFindingsReports: t.procedure
    .input(
      v.partial(
        v.object({
          dailyReportsOnly: v.boolean(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[\w-]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
        }),
      ),
    )
    .output(GetFindingsReportAccountSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime: t.procedure
    .input(
      v.object({
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
            ),
          ),
        ),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(GetRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime: t.procedure
    .input(
      v.object({
        dailyReportsOnly: v.optional(v.boolean()),
        endTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        nextToken: v.optional(
          v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
        ),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        startTime: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      }),
    )
    .output(ListFindingsReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedback: t.procedure
    .input(
      v.object({
        anomalyInstanceId: v.pipe(
          v.string(),
          v.regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
        ),
        profilingGroupName: v.pipe(
          v.string(),
          v.regex(/^[\w-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        comment: v.optional(
          v.pipe(v.string(), v.description('Optional feedback about this anomaly.')),
        ),
        type: v.pipe(
          v.picklist(['Positive', 'Negative']),
          v.description(
            ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
          ),
        ),
      }),
    )
    .output(SubmitFeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
