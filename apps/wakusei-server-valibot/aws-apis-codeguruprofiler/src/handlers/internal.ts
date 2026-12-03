import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetFindingsReportAccountSummaryResponseSchema,
  GetRecommendationsResponseSchema,
  ListFindingsReportsResponseSchema,
  SubmitFeedbackResponseSchema,
} from '../components'

export const getInternalFindingsReports = os
  .route({
    method: 'GET',
    path: '/internal/findingsReports',
    description:
      ' Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_FindingsReportSummary.html"> <code>FindingsReportSummary</code> </a> objects that contain analysis results for all profiling groups in your AWS account. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      dailyReportsOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
      ),
    }),
  )
  .output(GetFindingsReportAccountSummaryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime = os
  .route({
    method: 'GET',
    path: '/internal/profilingGroups/{profilingGroupName}/recommendations#endTime&startTime',
    description:
      ' Returns a list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_Recommendation.html"> <code>Recommendation</code> </a> objects that contain recommendations for a profiling group for a given time period. A list of <a href="https://docs.aws.amazon.com/codeguru/latest/profiler-api/API_Anomaly.html"> <code>Anomaly</code> </a> objects that contains details about anomalies detected in the profiling group for the same time period is also returned. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      profilingGroupName: v.pipe(
        v.string(),
        v.regex(/^[\w-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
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
      startTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  )
  .output(GetRecommendationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime = os
  .route({
    method: 'GET',
    path: '/internal/profilingGroups/{profilingGroupName}/findingsReports#endTime&startTime',
    description: 'List the available reports for a given profiling group and time range.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      profilingGroupName: v.pipe(
        v.string(),
        v.regex(/^[\w-]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      dailyReportsOnly: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/^[\w-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedback = os
  .route({
    method: 'POST',
    path: '/internal/profilingGroups/{profilingGroupName}/anomalies/{anomalyInstanceId}/feedback',
    description:
      'Sends feedback to CodeGuru Profiler about whether the anomaly detected by the analysis is useful or not.',
    successStatus: 204,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
