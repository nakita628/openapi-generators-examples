import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
      sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      createdAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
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
    v.union([
      v.intersect([CreateBarInsightFromCallTableDTOSchema, v.object({ type: v.literal('bar') })]),
      v.intersect([CreatePieInsightFromCallTableDTOSchema, v.object({ type: v.literal('pie') })]),
      v.intersect([CreateLineInsightFromCallTableDTOSchema, v.object({ type: v.literal('line') })]),
      v.intersect([CreateTextInsightFromCallTableDTOSchema, v.object({ type: v.literal('text') })]),
    ]),
  )
  .output(
    v.union([
      v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
      v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
      v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
      v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.union([
      v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
      v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
      v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
      v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.union([
      v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
      v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
      v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
      v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.union([
      v.intersect([BarInsightSchema, v.object({ type: v.literal('bar') })]),
      v.intersect([PieInsightSchema, v.object({ type: v.literal('pie') })]),
      v.intersect([LineInsightSchema, v.object({ type: v.literal('line') })]),
      v.intersect([TextInsightSchema, v.object({ type: v.literal('text') })]),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      formatPlan: v.optional(InsightRunFormatPlanSchema),
      timeRangeOverride: v.optional(
        v.pipe(
          InsightTimeRangeWithStepSchema,
          v.description(
            'This is the optional time range override for the insight.\nIf provided, overrides every field in the insight\'s timeRange.\nIf this is provided with missing fields, defaults will be used, not the insight\'s timeRange.\nstart default - "-7d"\nend default - "now"\nstep default - "day"\nFor Pie and Text Insights, step will be ignored even if provided.',
          ),
          v.metadata({ examples: ['{ start: "2025-01-01", end: "2025-01-07", step: "day" }'] }),
        ),
      ),
      assistantId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional runtime assistant scope for dashboards.\nThis is applied to call-table queries without mutating the saved insight.',
          ),
        ),
      ),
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
    v.union([
      v.intersect([CreateBarInsightFromCallTableDTOSchema, v.object({ type: v.literal('bar') })]),
      v.intersect([CreatePieInsightFromCallTableDTOSchema, v.object({ type: v.literal('pie') })]),
      v.intersect([CreateLineInsightFromCallTableDTOSchema, v.object({ type: v.literal('line') })]),
      v.intersect([CreateTextInsightFromCallTableDTOSchema, v.object({ type: v.literal('text') })]),
    ]),
  )
  .output(InsightRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportingBoard = os
  .route({ method: 'GET', path: '/reporting/board', tags: ['Board'], summary: 'Get Boards' })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(1),
        ),
      ),
      sortOrder: v.optional(v.picklist(['ASC', 'DESC'])),
      sortBy: v.optional(v.picklist(['createdAt', 'duration', 'cost'])),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      createdAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      createdAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLt: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtGe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updatedAtLe: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportingBoardId = os
  .route({
    method: 'DELETE',
    path: '/reporting/board/{id}',
    tags: ['Board'],
    summary: 'Delete Board',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      items: v.optional(
        v.pipe(
          v.array(v.union([BoardInsightItemSchema, BoardMetricWidgetItemSchema])),
          v.description(
            'This is the contents of the Board, which is an array of objects defining the type, contents, and position of the widgets on the Board.',
          ),
        ),
      ),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description('This is the name of the Board.'),
        ),
      ),
      layout: v.optional(
        v.pipe(BoardLayoutSchema, v.description('This is the layout of the Board.')),
      ),
      timeRangeOverride: v.optional(
        v.pipe(
          InsightTimeRangeWithStepSchema,
          v.description(
            'This is the timerange override for the board.\nBy default, individual insights have their own timerange.\nThis is a global override for the board which will be passed to all insights on the board.',
          ),
        ),
      ),
    }),
  )
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
