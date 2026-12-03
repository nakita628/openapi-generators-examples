import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BarInsightSchema,
  BoardInsightItemSchema,
  BoardLayoutSchema,
  BoardMetricWidgetItemSchema,
  BoardPaginatedResponseSchema,
  BoardSchema,
  CreateBarInsightFromCallTableDTOSchema,
  CreateBoardDTOSchema,
  CreateLineInsightFromCallTableDTOSchema,
  CreatePieInsightFromCallTableDTOSchema,
  CreateTextInsightFromCallTableDTOSchema,
  InsightPaginatedResponseSchema,
  InsightRunFormatPlanSchema,
  InsightRunResponseSchema,
  InsightTimeRangeWithStepSchema,
  LineInsightSchema,
  PieInsightSchema,
  TextInsightSchema,
} from '../components'

export const getReportingInsight = os
  .route({ method: 'GET', path: '/reporting/insight', tags: ['Insight'], summary: 'Get Insights' })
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
  .output(InsightPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingInsight = os
  .route({
    method: 'POST',
    path: '/reporting/insight',
    tags: ['Insight'],
    summary: 'Create Insight',
    successStatus: 201,
  })
  .input(
    z.xor([
      z.intersection(CreateBarInsightFromCallTableDTOSchema, z.object({ type: z.literal('bar') })),
      z.intersection(CreatePieInsightFromCallTableDTOSchema, z.object({ type: z.literal('pie') })),
      z.intersection(
        CreateLineInsightFromCallTableDTOSchema,
        z.object({ type: z.literal('line') }),
      ),
      z.intersection(
        CreateTextInsightFromCallTableDTOSchema,
        z.object({ type: z.literal('text') }),
      ),
    ]),
  )
  .output(
    z.xor([
      z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
      z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
      z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
      z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportingInsightId = os
  .route({
    method: 'GET',
    path: '/reporting/insight/{id}',
    tags: ['Insight'],
    summary: 'Get Insight',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.xor([
      z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
      z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
      z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
      z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportingInsightId = os
  .route({
    method: 'DELETE',
    path: '/reporting/insight/{id}',
    tags: ['Insight'],
    summary: 'Delete Insight',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.xor([
      z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
      z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
      z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
      z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReportingInsightId = os
  .route({
    method: 'PATCH',
    path: '/reporting/insight/{id}',
    tags: ['Insight'],
    summary: 'Update Insight',
  })
  .input(z.object({ id: z.uuid() }))
  .output(
    z.xor([
      z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
      z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
      z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
      z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
    ]),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingInsightIdRun = os
  .route({
    method: 'POST',
    path: '/reporting/insight/{id}/run',
    tags: ['Insight'],
    summary: 'Run Insight',
  })
  .input(
    z.object({
      id: z.uuid(),
      formatPlan: InsightRunFormatPlanSchema.exactOptional(),
      timeRangeOverride: InsightTimeRangeWithStepSchema.meta({
        description:
          'This is the optional time range override for the insight.\nIf provided, overrides every field in the insight\'s timeRange.\nIf this is provided with missing fields, defaults will be used, not the insight\'s timeRange.\nstart default - "-7d"\nend default - "now"\nstep default - "day"\nFor Pie and Text Insights, step will be ignored even if provided.',
        examples: ['{ start: "2025-01-01", end: "2025-01-07", step: "day" }'],
      }).exactOptional(),
      assistantId: z
        .string()
        .meta({
          description:
            'Optional runtime assistant scope for dashboards.\nThis is applied to call-table queries without mutating the saved insight.',
        })
        .exactOptional(),
    }),
  )
  .output(InsightRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingInsightPreview = os
  .route({
    method: 'POST',
    path: '/reporting/insight/preview',
    tags: ['Insight'],
    summary: 'Preview Insight',
  })
  .input(
    z.xor([
      z.intersection(CreateBarInsightFromCallTableDTOSchema, z.object({ type: z.literal('bar') })),
      z.intersection(CreatePieInsightFromCallTableDTOSchema, z.object({ type: z.literal('pie') })),
      z.intersection(
        CreateLineInsightFromCallTableDTOSchema,
        z.object({ type: z.literal('line') }),
      ),
      z.intersection(
        CreateTextInsightFromCallTableDTOSchema,
        z.object({ type: z.literal('text') }),
      ),
    ]),
  )
  .output(InsightRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportingBoard = os
  .route({ method: 'GET', path: '/reporting/board', tags: ['Board'], summary: 'Get Boards' })
  .input(
    z.object({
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
  .output(BoardPaginatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReportingBoard = os
  .route({
    method: 'POST',
    path: '/reporting/board',
    tags: ['Board'],
    summary: 'Create Board',
    successStatus: 201,
  })
  .input(CreateBoardDTOSchema)
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportingBoardDefaultMetricsOverview = os
  .route({
    method: 'GET',
    path: '/reporting/board/default/metrics-overview',
    tags: ['Board'],
    summary: 'Get Default Metrics Overview Board',
  })
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportingBoardId = os
  .route({ method: 'GET', path: '/reporting/board/{id}', tags: ['Board'], summary: 'Get Board' })
  .input(z.object({ id: z.uuid() }))
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportingBoardId = os
  .route({
    method: 'DELETE',
    path: '/reporting/board/{id}',
    tags: ['Board'],
    summary: 'Delete Board',
  })
  .input(z.object({ id: z.uuid() }))
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReportingBoardId = os
  .route({
    method: 'PATCH',
    path: '/reporting/board/{id}',
    tags: ['Board'],
    summary: 'Update Board',
  })
  .input(
    z.object({
      id: z.uuid(),
      items: z
        .array(z.xor([BoardInsightItemSchema, BoardMetricWidgetItemSchema]))
        .meta({
          description:
            'This is the contents of the Board, which is an array of objects defining the type, contents, and position of the widgets on the Board.',
        })
        .exactOptional(),
      name: z
        .string()
        .min(1)
        .max(40)
        .meta({ description: 'This is the name of the Board.' })
        .exactOptional(),
      layout: BoardLayoutSchema.meta({
        description: 'This is the layout of the Board.',
      }).exactOptional(),
      timeRangeOverride: InsightTimeRangeWithStepSchema.meta({
        description:
          'This is the timerange override for the board.\nBy default, individual insights have their own timerange.\nThis is a global override for the board which will be passed to all insights on the board.',
      }).exactOptional(),
    }),
  )
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
