import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetInsightsByAssessmentResponseSchema,
  GetInsightsResponseSchema,
  ListAssessmentControlInsightsByControlDomainResponseSchema,
  ListControlDomainInsightsByAssessmentResponseSchema,
  ListControlDomainInsightsResponseSchema,
  ListControlInsightsByControlDomainResponseSchema,
} from '../components'

const t = initTRPC.create()

export const insightsRouter = t.router({
  getInsights: t.procedure.output(GetInsightsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInsightsAssessmentsAssessmentId: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
      }),
    )
    .output(GetInsightsByAssessmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsControlsByAssessmentControlDomainIdAssessmentId: t.procedure
    .input(
      z.object({
        controlDomainId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(ListAssessmentControlInsightsByControlDomainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsControlDomains: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(ListControlDomainInsightsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsControlDomainsByAssessmentAssessmentId: t.procedure
    .input(
      z.object({
        assessmentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(ListControlDomainInsightsByAssessmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInsightsControlsControlDomainId: t.procedure
    .input(
      z.object({
        controlDomainId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(ListControlInsightsByControlDomainResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
