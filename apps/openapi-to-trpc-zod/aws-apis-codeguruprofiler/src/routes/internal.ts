import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        dailyReportsOnly: z.boolean().exactOptional(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(GetFindingsReportAccountSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalProfilingGroupsProfilingGroupNameRecommendationsEndTimeStartTime: t.procedure
    .input(
      z.object({
        endTime: z.iso.datetime({ offset: true }),
        locale: z
          .string()
          .meta({
            description:
              'BCP47 language code. Supported locales: de-DE, en-GB, en-US, es-ES, fr-FR, it-IT, ja-JP, ko-KR, pt-BR, zh-CN, zh-TW',
          })
          .exactOptional(),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        startTime: z.iso.datetime({ offset: true }),
      }),
    )
    .output(GetRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInternalProfilingGroupsProfilingGroupNameFindingsReportsEndTimeStartTime: t.procedure
    .input(
      z.object({
        dailyReportsOnly: z.boolean().exactOptional(),
        endTime: z.iso.datetime({ offset: true }),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(64)
          .exactOptional(),
        profilingGroupName: z
          .string()
          .regex(/^[\w-]+$/)
          .min(1)
          .max(255),
        startTime: z.iso.datetime({ offset: true }),
      }),
    )
    .output(ListFindingsReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInternalProfilingGroupsProfilingGroupNameAnomaliesAnomalyInstanceIdFeedback: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
