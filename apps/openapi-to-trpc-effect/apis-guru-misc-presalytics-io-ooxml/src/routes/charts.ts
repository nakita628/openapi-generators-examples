import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ChartAxesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsAxisDataTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ChartAxisDataTypesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsAxisDataTypesTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ChartAxisDataTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsAxisDataTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChartAxisDataTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsChartDataId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ChartChartDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsChartUpdateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChartChartDataDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartsChartUpdateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The Chart Id' }),
          categoryNames: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
          chartId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          dataPoints: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Array(Schema.Number)))),
          seriesNames: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsChildObjectsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ChildObjectsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsColumnCollectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ChartColumnCollectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsColumnsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ChartColumnsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsDataPointsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ChartDataPointsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsDetailsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ChartChartsDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsOpenOfficeXmlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          updated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OoxmlDTOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartsOpenOfficeXmlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          openOfficeXml: Schema.optionalKey(Schema.NullOr(Schema.String)),
          type: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsPlotType: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ChartPlotTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsPlotTypeTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ChartPlotTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsPlotTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChartPlotTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowCol: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ChartRowColSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowColTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ChartRowColSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowColId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChartRowColSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowCollectionsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ChartRowCollectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowNameFormatTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ChartRowNameFormatTypesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowNameFormatTypesTypeIdTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type_id: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(ChartRowNameFormatTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowNameFormatTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isUUID()).annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChartRowNameFormatTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsRowsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(ChartRowsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsSvgId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          use_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'An Id of the respository DTO elemennt',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChartChartsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
