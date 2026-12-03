import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChartAxesSchema,
  ChartAxisDataTypesSchema,
  ChartChartDataDTOSchema,
  ChartChartDataSchema,
  ChartChartsDetailsSchema,
  ChartChartsSchema,
  ChartColumnCollectionsSchema,
  ChartColumnsSchema,
  ChartDataPointsSchema,
  ChartPlotTypeSchema,
  ChartRowColSchema,
  ChartRowCollectionsSchema,
  ChartRowNameFormatTypesSchema,
  ChartRowsSchema,
  ChildObjectsSchema,
  OoxmlDTOSchema,
} from '../components'

const t = initTRPC.create()

export const ChartsRouter = t.router({
  getChartsAxesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ChartAxesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsAxisDataTypes: t.procedure.output(z.array(ChartAxisDataTypesSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartsAxisDataTypesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(ChartAxisDataTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsAxisDataTypesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(ChartAxisDataTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsChartDataId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ChartChartDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsChartUpdateId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(ChartChartDataDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartsChartUpdateId: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'The Chart Id' }),
        categoryNames: z.array(z.string()).nullable().exactOptional(),
        chartId: z.uuid().exactOptional(),
        dataPoints: z.array(z.array(z.number())).nullable().exactOptional(),
        seriesNames: z.array(z.string()).nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsChildObjectsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(ChildObjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsColumnCollectionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ChartColumnCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsColumnsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ChartColumnsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsDataPointsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ChartDataPointsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsDetailsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ChartChartsDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsOpenOfficeXmlId: t.procedure
    .input(z.object({ id: z.uuid(), updated: z.boolean().default(true).exactOptional() }))
    .output(OoxmlDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartsOpenOfficeXmlId: t.procedure
    .input(
      z.object({
        id: z.string(),
        openOfficeXml: z.string().nullable().exactOptional(),
        type: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsPlotType: t.procedure.output(z.array(ChartPlotTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartsPlotTypeTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(ChartPlotTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsPlotTypeId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(ChartPlotTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowCol: t.procedure.output(z.array(ChartRowColSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartsRowColTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(ChartRowColSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowColId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(ChartRowColSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowCollectionsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ChartRowCollectionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowNameFormatTypes: t.procedure
    .output(z.array(ChartRowNameFormatTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowNameFormatTypesTypeIdTypeId: t.procedure
    .input(z.object({ type_id: z.int32() }))
    .output(ChartRowNameFormatTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowNameFormatTypesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: '' }) }))
    .output(ChartRowNameFormatTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(ChartRowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsSvgId: t.procedure
    .input(z.object({ id: z.uuid(), use_cache: z.boolean().default(false).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsId: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'An Id of the respository DTO elemennt' }) }),
    )
    .output(ChartChartsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
