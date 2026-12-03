import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({ description: 'The total record count on the backend' }),
          ),
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: "A list of item ids, useful when you don't know the column id",
            }),
          ),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          list_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          list_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['List Items'],
            }),
          ),
          order_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of allowed columns to sort',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Array(ChartRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChart: t.procedure
    .input(Schema.toStandardSchemaV1(ChartRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ChartRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChart: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add_columns: Schema.optionalKey(Schema.Struct({})),
          edit_columns: Schema.optionalKey(Schema.Struct({})),
          filters: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter name. Will be translated by babel',
                      }),
                    ),
                    operator: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The filter operation key to use on list filters',
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The user permissions for this API resource',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChartData: t.procedure
    .input(Schema.toStandardSchemaV1(ChartDataQueryContextSchemaSchema))
    .output(Schema.toStandardSchemaV1(ChartDataResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartDataCacheKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ cache_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(ChartDataResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartFavoriteStatus: t.procedure
    .output(Schema.toStandardSchemaV1(GetFavStarIdsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChartImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The description for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice description for the column'],
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ description: 'The item id' })),
          label_columns: Schema.optionalKey(
            Schema.Struct({
              column_name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The label for the column name. Will be translated by babel',
                  jsonSchemaExamples: ['A Nice label for the column'],
                }),
              ),
            }),
          ),
          result: Schema.optionalKey(ChartRestApiGetSchema),
          show_columns: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'A list of columns' }),
          ),
          show_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A title to render. Will be translated by babel',
              jsonSchemaExamples: ['Show Item Details'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          cache_timeout: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
            }),
          ),
          dashboards: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt32()).annotate({
                description: 'A list of dashboards to include this new chart to.',
              }),
            ),
          ),
          datasource_id: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
            }),
          ),
          datasource_type: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['druid', 'table', 'view'])).annotate({
              description: 'The type of dataset/datasource identified on `datasource_id`.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'A description of the chart propose.',
            }),
          ),
          owners: Schema.optionalKey(
            Schema.Array(
              Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
              }),
            ),
          ),
          params: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
            }),
          ),
          query_context: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
            }),
          ),
          slice_name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ).annotate({ description: 'The name of the chart.' }),
          ),
          viz_type: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 250, {
                  expected: 'a string of at most 250 characters',
                }),
              ),
            ).annotate({
              description: 'The type of chart visualization used.',
              jsonSchemaExamples: [['bar', 'line_multi', 'area', 'table']],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(ChartRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChartPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkCacheScreenshot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(ChartCacheScreenshotResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          format: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChartDataResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkScreenshotDigest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pk: Schema.Number.check(Schema.isInt()), digest: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkThumbnailDigest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pk: Schema.Number.check(Schema.isInt()), digest: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
