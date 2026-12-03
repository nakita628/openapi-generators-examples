import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('string'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'sortOrder?': type("'ASC' | 'DESC'"),
      'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
      'createdAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
    type(
      type(
        type(type(CreateBarInsightFromCallTableDTOSchema).and({ type: "'bar'" })).or(
          type(CreatePieInsightFromCallTableDTOSchema).and({ type: "'pie'" }),
        ),
      ).or(type(CreateLineInsightFromCallTableDTOSchema).and({ type: "'line'" })),
    ).or(type(CreateTextInsightFromCallTableDTOSchema).and({ type: "'text'" })),
  )
  .output(
    type(
      type(
        type(type(BarInsightSchema).and({ type: "'bar'" })).or(
          type(PieInsightSchema).and({ type: "'pie'" }),
        ),
      ).or(type(LineInsightSchema).and({ type: "'line'" })),
    ).or(type(TextInsightSchema).and({ type: "'text'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportingInsightId = os
  .route({
    method: 'GET',
    path: '/reporting/insight/{id}',
    tags: ['Insight'],
    summary: 'Get Insight',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type(
      type(
        type(type(BarInsightSchema).and({ type: "'bar'" })).or(
          type(PieInsightSchema).and({ type: "'pie'" }),
        ),
      ).or(type(LineInsightSchema).and({ type: "'line'" })),
    ).or(type(TextInsightSchema).and({ type: "'text'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportingInsightId = os
  .route({
    method: 'DELETE',
    path: '/reporting/insight/{id}',
    tags: ['Insight'],
    summary: 'Delete Insight',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type(
      type(
        type(type(BarInsightSchema).and({ type: "'bar'" })).or(
          type(PieInsightSchema).and({ type: "'pie'" }),
        ),
      ).or(type(LineInsightSchema).and({ type: "'line'" })),
    ).or(type(TextInsightSchema).and({ type: "'text'" })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReportingInsightId = os
  .route({
    method: 'PATCH',
    path: '/reporting/insight/{id}',
    tags: ['Insight'],
    summary: 'Update Insight',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type(
      type(
        type(type(BarInsightSchema).and({ type: "'bar'" })).or(
          type(PieInsightSchema).and({ type: "'pie'" }),
        ),
      ).or(type(LineInsightSchema).and({ type: "'line'" })),
    ).or(type(TextInsightSchema).and({ type: "'text'" })),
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
    type({
      id: type('string.uuid'),
      'formatPlan?': InsightRunFormatPlanSchema,
      'timeRangeOverride?': InsightTimeRangeWithStepSchema.describe(
        'This is the optional time range override for the insight.\nIf provided, overrides every field in the insight\'s timeRange.\nIf this is provided with missing fields, defaults will be used, not the insight\'s timeRange.\nstart default - "-7d"\nend default - "now"\nstep default - "day"\nFor Pie and Text Insights, step will be ignored even if provided.',
      ),
      'assistantId?': type('string').describe(
        'Optional runtime assistant scope for dashboards.\nThis is applied to call-table queries without mutating the saved insight.',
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
    type(
      type(
        type(type(CreateBarInsightFromCallTableDTOSchema).and({ type: "'bar'" })).or(
          type(CreatePieInsightFromCallTableDTOSchema).and({ type: "'pie'" }),
        ),
      ).or(type(CreateLineInsightFromCallTableDTOSchema).and({ type: "'line'" })),
    ).or(type(CreateTextInsightFromCallTableDTOSchema).and({ type: "'text'" })),
  )
  .output(InsightRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportingBoard = os
  .route({ method: 'GET', path: '/reporting/board', tags: ['Board'], summary: 'Get Boards' })
  .input(
    type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1'),
      'sortOrder?': type("'ASC' | 'DESC'"),
      'sortBy?': type("'createdAt' | 'duration' | 'cost'"),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
      'createdAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
  .input(type({ id: type('string.uuid') }))
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportingBoardId = os
  .route({
    method: 'DELETE',
    path: '/reporting/board/{id}',
    tags: ['Board'],
    summary: 'Delete Board',
  })
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'items?': type(type(BoardInsightItemSchema).or(BoardMetricWidgetItemSchema))
        .array()
        .describe(
          'This is the contents of the Board, which is an array of objects defining the type, contents, and position of the widgets on the Board.',
        ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('This is the name of the Board.'),
      'layout?': BoardLayoutSchema.describe('This is the layout of the Board.'),
      'timeRangeOverride?': InsightTimeRangeWithStepSchema.describe(
        'This is the timerange override for the board.\nBy default, individual insights have their own timerange.\nThis is a global override for the board which will be passed to all insights on the board.',
      ),
    }),
  )
  .output(BoardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
