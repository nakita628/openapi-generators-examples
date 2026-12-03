import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      dailyReportsOnly: z.stringbool().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(64)
        .exactOptional(),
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
    z.object({
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255),
      endTime: z.iso.datetime({ offset: true }),
      locale: z
        .string()
        .meta({
          description:
            'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
        })
        .exactOptional(),
      startTime: z.iso.datetime({ offset: true }),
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
    z.object({
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255),
      dailyReportsOnly: z.stringbool().exactOptional(),
      endTime: z.iso.datetime({ offset: true }),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(64)
        .exactOptional(),
      startTime: z.iso.datetime({ offset: true }),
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
    z.object({
      anomalyInstanceId: z
        .string()
        .regex(/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}/),
      profilingGroupName: z
        .string()
        .regex(/^[\w-]+$/)
        .min(1)
        .max(255),
      comment: z
        .string()
        .meta({ description: 'Optional feedback about this anomaly.' })
        .exactOptional(),
      type: z
        .enum(['Positive', 'Negative'])
        .meta({
          description:
            ' The feedback tpye. Thee are two valid values, <code>Positive</code> and <code>Negative</code>. ',
        }),
    }),
  )
  .output(SubmitFeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
