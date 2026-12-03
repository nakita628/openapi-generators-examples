import { initTRPC, TRPCError } from '@trpc/server'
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
  UpdateBarInsightFromCallTableDTOSchema,
  UpdateLineInsightFromCallTableDTOSchema,
  UpdatePieInsightFromCallTableDTOSchema,
  UpdateTextInsightFromCallTableDTOSchema,
} from '../components'

const t = initTRPC.create()

export const reportingRouter = t.router({
  getReportingInsight: t.procedure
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
    .output(InsightPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingInsight: t.procedure
    .input(
      z.xor([
        z.intersection(
          CreateBarInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('bar') }),
        ),
        z.intersection(
          CreatePieInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('pie') }),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportingInsightId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
        z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
        z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
        z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportingInsightId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.xor([
        z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
        z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
        z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
        z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportingInsightId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        body: z.xor([
          z.intersection(
            UpdateBarInsightFromCallTableDTOSchema,
            z.object({ type: z.literal('bar') }),
          ),
          z.intersection(
            UpdatePieInsightFromCallTableDTOSchema,
            z.object({ type: z.literal('pie') }),
          ),
          z.intersection(
            UpdateLineInsightFromCallTableDTOSchema,
            z.object({ type: z.literal('line') }),
          ),
          z.intersection(
            UpdateTextInsightFromCallTableDTOSchema,
            z.object({ type: z.literal('text') }),
          ),
        ]),
      }),
    )
    .output(
      z.xor([
        z.intersection(BarInsightSchema, z.object({ type: z.literal('bar') })),
        z.intersection(PieInsightSchema, z.object({ type: z.literal('pie') })),
        z.intersection(LineInsightSchema, z.object({ type: z.literal('line') })),
        z.intersection(TextInsightSchema, z.object({ type: z.literal('text') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingInsightIdRun: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingInsightPreview: t.procedure
    .input(
      z.xor([
        z.intersection(
          CreateBarInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('bar') }),
        ),
        z.intersection(
          CreatePieInsightFromCallTableDTOSchema,
          z.object({ type: z.literal('pie') }),
        ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportingBoard: t.procedure
    .input(
      z.object({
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
    .output(BoardPaginatedResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReportingBoard: t.procedure
    .input(CreateBoardDTOSchema)
    .output(BoardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReportingBoardDefaultMetricsOverview: t.procedure.output(BoardSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getReportingBoardId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReportingBoardId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(BoardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReportingBoardId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
