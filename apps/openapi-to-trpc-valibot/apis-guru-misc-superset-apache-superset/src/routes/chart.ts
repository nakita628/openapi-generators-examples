import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          count: v.pipe(v.number(), v.description('The total record count on the backend')),
          description_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The description for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice description for the column'] }),
              ),
            }),
          ),
          ids: v.pipe(
            v.array(v.string()),
            v.description("A list of item ids, useful when you don't know the column id"),
          ),
          label_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The label for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice label for the column'] }),
              ),
            }),
          ),
          list_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          list_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['List Items'] }),
          ),
          order_columns: v.pipe(
            v.array(v.string()),
            v.description('A list of allowed columns to sort'),
          ),
          result: v.pipe(
            v.array(ChartRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChart: t.procedure
    .input(ChartRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: ChartRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChart: t.procedure.output(v.partial(v.object({ message: v.string() }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartInfo: t.procedure
    .output(
      v.partial(
        v.object({
          add_columns: v.object({}),
          edit_columns: v.object({}),
          filters: v.partial(
            v.object({
              column_name: v.array(
                v.partial(
                  v.object({
                    name: v.pipe(
                      v.string(),
                      v.description('The filter name. Will be translated by babel'),
                    ),
                    operator: v.pipe(
                      v.string(),
                      v.description('The filter operation key to use on list filters'),
                    ),
                  }),
                ),
              ),
            }),
          ),
          permissions: v.pipe(
            v.array(v.string()),
            v.description('The user permissions for this API resource'),
          ),
        }),
      ),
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
    .input(v.object({ cache_key: v.string() }))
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
  postChartImport: t.procedure.output(v.partial(v.object({ message: v.string() }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChartRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          description_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The description for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice description for the column'] }),
              ),
            }),
          ),
          id: v.pipe(v.string(), v.description('The item id')),
          label_columns: v.partial(
            v.object({
              column_name: v.pipe(
                v.string(),
                v.description('The label for the column name. Will be translated by babel'),
                v.metadata({ examples: ['A Nice label for the column'] }),
              ),
            }),
          ),
          result: ChartRestApiGetSchema,
          show_columns: v.pipe(v.array(v.string()), v.description('A list of columns')),
          show_title: v.pipe(
            v.string(),
            v.description('A title to render. Will be translated by babel'),
            v.metadata({ examples: ['Show Item Details'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChartPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        cache_timeout: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'Duration (in seconds) of the caching timeout for this chart. Note this defaults to the datasource/table timeout if undefined.',
            ),
          ),
        ),
        dashboards: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('A list of dashboards to include this new chart to.'),
            ),
          ),
        ),
        datasource_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description(
              'The id of the dataset/datasource this new chart will use. A complete datasource identification needs `datasouce_id` and `datasource_type`.',
            ),
          ),
        ),
        datasource_type: v.optional(
          v.pipe(
            v.nullable(v.picklist(['druid', 'table', 'view'])),
            v.description('The type of dataset/datasource identified on `datasource_id`.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('A description of the chart propose.')),
        ),
        owners: v.optional(
          v.array(
            v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Owner are users ids allowed to delete or change this chart. If left empty you will be one of the owners of the chart.',
              ),
            ),
          ),
        ),
        params: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Parameters are generated dynamically when clicking the save or overwrite button in the explore view. This JSON object for power users who may want to alter specific parameters.',
            ),
          ),
        ),
        query_context: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The query context represents the queries that need to run in order to generate the data the visualization, and in what format the data should be returned.',
            ),
          ),
        ),
        slice_name: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
            v.description('The name of the chart.'),
          ),
        ),
        viz_type: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250))),
            v.description('The type of chart visualization used.'),
            v.metadata({ examples: [['bar', 'line_multi', 'area', 'table']] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: ChartRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChartPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkCacheScreenshot: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(ChartCacheScreenshotResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkData: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        format: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(ChartDataResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkScreenshotDigest: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()), digest: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChartPkThumbnailDigest: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()), digest: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
