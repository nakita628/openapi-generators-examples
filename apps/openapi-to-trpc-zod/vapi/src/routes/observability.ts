import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateScorecardDTOSchema,
  ScorecardMetricSchema,
  ScorecardPaginatedResponseSchema,
  ScorecardSchema,
} from '../components'

const t = initTRPC.create()

export const observabilityRouter = t.router({
  getObservabilityScorecardId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ScorecardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteObservabilityScorecardId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ScorecardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchObservabilityScorecardId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z
          .string()
          .max(80)
          .meta({
            description:
              'This is the name of the scorecard. It is only for user reference and will not be used for any evaluation.',
          })
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .meta({
            description:
              'This is the description of the scorecard. It is only for user reference and will not be used for any evaluation.',
          })
          .exactOptional(),
        metrics: z
          .array(ScorecardMetricSchema)
          .meta({
            description:
              'These are the metrics that will be used to evaluate the scorecard.\nEach metric will have a set of conditions and points that will be used to generate the score.',
          })
          .exactOptional(),
        assistantIds: z
          .array(z.string())
          .meta({
            description:
              "These are the assistant IDs that this scorecard is linked to.\nWhen linked to assistants, this scorecard will be available for evaluation during those assistants' calls.",
          })
          .exactOptional(),
      }),
    )
    .output(ScorecardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getObservabilityScorecard: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        page: z.number().min(1).exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z.number().min(0).max(1000).exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ScorecardPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postObservabilityScorecard: t.procedure
    .input(CreateScorecardDTOSchema)
    .output(ScorecardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
