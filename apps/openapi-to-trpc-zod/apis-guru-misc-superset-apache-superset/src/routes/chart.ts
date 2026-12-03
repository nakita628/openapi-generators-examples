import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ChartCacheScreenshotResponseSchemaSchema,
  ChartDataQueryContextSchemaSchema,
  ChartDataResponseSchemaSchema,
  ChartRestApiGetListSchema,
  ChartRestApiGetSchema,
  ChartRestApiPostSchema,
  ChartRestApiPutSchema,
  GetFavStarIdsSchemaSchema,
  RelatedResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const chartRouter = t.router({
  getChart: t.procedure
    .output(
      z.object({
        count: z
          .number()
          .meta({ description: 'The total record count on the backend' })
          .exactOptional(),
        description_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The description for the column name. Will be translated by babel',
                examples: ['A Nice description for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        ids: z
          .array(z.string())
          .meta({ description: "A list of item ids, useful when you don't know the column id" })
          .exactOptional(),
        label_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The label for the column name. Will be translated by babel',
                examples: ['A Nice label for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        list_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        list_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['List Items'],
          })
          .exactOptional(),
        order_columns: z
          .array(z.string())
          .meta({ description: 'A list of allowed columns to sort' })
          .exactOptional(),
        result: z
          .array(ChartRestApiGetListSchema)
          .meta({ description: 'The result from the get list query' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChart: t.procedure
    .input(ChartRestApiPostSchema)
    .output(
      z.object({ id: z.number().exactOptional(), result: ChartRestApiPostSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChart: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartInfo: t.procedure
    .output(
      z.object({
        add_columns: z.object({}).exactOptional(),
        edit_columns: z.object({}).exactOptional(),
        filters: z
          .object({
            column_name: z
              .array(
                z.object({
                  name: z
                    .string()
                    .meta({ description: 'The filter name. Will be translated by babel' })
                    .exactOptional(),
                  operator: z
                    .string()
                    .meta({ description: 'The filter operation key to use on list filters' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .meta({ description: 'The user permissions for this API resource' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChartData: t.procedure
    .input(ChartDataQueryContextSchemaSchema)
    .output(ChartDataResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartDataCacheKey: t.procedure
    .input(z.object({ cache_key: z.string() }))
    .output(ChartDataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postChartImport: t.procedure
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartRelatedColumnName: t.procedure
    .input(z.object({ column_name: z.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(
      z.object({
        description_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The description for the column name. Will be translated by babel',
                examples: ['A Nice description for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z.string().meta({ description: 'The item id' }).exactOptional(),
        label_columns: z
          .object({
            column_name: z
              .string()
              .meta({
                description: 'The label for the column name. Will be translated by babel',
                examples: ['A Nice label for the column'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        result: ChartRestApiGetSchema.exactOptional(),
        show_columns: z
          .array(z.string())
          .meta({ description: 'A list of columns' })
          .exactOptional(),
        show_title: z
          .string()
          .meta({
            description: 'A title to render. Will be translated by babel',
            examples: ['Show Item Details'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartPk: t.procedure
    .input(
      z.object({
        pk: z.int(),
        cache_timeout: z
          .int32()
          .nullable()
          .meta({
            description:
              'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
          })
          .exactOptional(),
        dashboards: z
          .array(
            z.int32().meta({ description: 'A list of dashboards to include this new chart to.' }),
          )
          .exactOptional(),
        datasource_id: z
          .int32()
          .nullable()
          .meta({
            description:
              'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
          })
          .exactOptional(),
        datasource_type: z
          .enum(['druid', 'table', 'view'])
          .nullable()
          .meta({ description: 'The type of dataset/datasource identified on `datasource_id`.' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'A description of the chart propose.' })
          .exactOptional(),
        owners: z
          .array(
            z
              .int32()
              .meta({
                description:
                  'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
              }),
          )
          .exactOptional(),
        params: z
          .string()
          .nullable()
          .meta({
            description:
              'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
          })
          .exactOptional(),
        query_context: z
          .string()
          .nullable()
          .meta({
            description:
              'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
          })
          .exactOptional(),
        slice_name: z
          .string()
          .min(0)
          .max(250)
          .nullable()
          .meta({ description: 'The name of the chart.' })
          .exactOptional(),
        viz_type: z
          .string()
          .min(0)
          .max(250)
          .nullable()
          .meta({
            description: 'The type of chart visualization used.',
            examples: [['bar', 'line_multi', 'area', 'table']],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({ id: z.number().exactOptional(), result: ChartRestApiPutSchema.exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChartPk: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(z.object({ message: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkCacheScreenshot: t.procedure
    .input(z.object({ pk: z.int() }))
    .output(ChartCacheScreenshotResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkData: t.procedure
    .input(
      z.object({
        pk: z.int(),
        format: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(ChartDataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkScreenshotDigest: t.procedure
    .input(z.object({ pk: z.int(), digest: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkThumbnailDigest: t.procedure
    .input(z.object({ pk: z.int(), digest: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
