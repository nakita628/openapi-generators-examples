import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateScorecardDTOSchema,
  ScorecardMetricSchema,
  ScorecardPaginatedResponseSchema,
  ScorecardSchema,
} from '../components'

export const getObservabilityScorecardId = os
  .route({
    method: 'GET',
    path: '/observability/scorecard/{id}',
    tags: ['Observability/Scorecard'],
    summary: 'Get Scorecard',
  })
  .input(z.object({ id: z.string() }))
  .output(ScorecardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteObservabilityScorecardId = os
  .route({
    method: 'DELETE',
    path: '/observability/scorecard/{id}',
    tags: ['Observability/Scorecard'],
    summary: 'Delete Scorecard',
  })
  .input(z.object({ id: z.string() }))
  .output(ScorecardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchObservabilityScorecardId = os
  .route({
    method: 'PATCH',
    path: '/observability/scorecard/{id}',
    tags: ['Observability/Scorecard'],
    summary: 'Update Scorecard',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getObservabilityScorecard = os
  .route({
    method: 'GET',
    path: '/observability/scorecard',
    tags: ['Observability/Scorecard'],
    summary: 'List Scorecards',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1),
        )
        .exactOptional(),
      sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
      sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postObservabilityScorecard = os
  .route({
    method: 'POST',
    path: '/observability/scorecard',
    tags: ['Observability/Scorecard'],
    summary: 'Create Scorecard',
    successStatus: 201,
  })
  .input(CreateScorecardDTOSchema)
  .output(ScorecardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
