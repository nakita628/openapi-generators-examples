import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ChartEntityResponseSchemaSchema,
  DashboardDatasetSchemaSchema,
  DashboardGetResponseSchemaSchema,
  DashboardRestApiGetListSchema,
  DashboardRestApiPostSchema,
  DashboardRestApiPutSchema,
  GetFavStarIdsSchemaSchema,
  RelatedResponseSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardRouter = t.router({
  getDashboard: t.procedure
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
            v.array(DashboardRestApiGetListSchema),
            v.description('The result from the get list query'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboard: t.procedure
    .input(DashboardRestApiPostSchema)
    .output(v.partial(v.object({ id: v.number(), result: DashboardRestApiPostSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboard: t.procedure.output(v.partial(v.object({ message: v.string() }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDashboardInfo: t.procedure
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
  getDashboardExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDashboardFavoriteStatus: t.procedure.output(GetFavStarIdsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDashboardImport: t.procedure
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardRelatedColumnName: t.procedure
    .input(v.object({ column_name: v.string() }))
    .output(RelatedResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardIdOrSlug: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: DashboardGetResponseSchemaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardIdOrSlugCharts: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: v.array(ChartEntityResponseSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardIdOrSlugDatasets: t.procedure
    .input(v.object({ id_or_slug: v.string() }))
    .output(v.partial(v.object({ result: v.array(DashboardDatasetSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardPk: t.procedure
    .input(
      v.object({
        pk: v.pipe(v.number(), v.integer()),
        css: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Override CSS for the dashboard.')),
        ),
        dashboard_title: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(500))),
            v.description('A title for the dashboard.'),
          ),
        ),
        json_metadata: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
            ),
          ),
        ),
        owners: v.optional(
          v.array(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description(
                'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
              ),
            ),
          ),
        ),
        position_json: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
            ),
          ),
        ),
        published: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Determines whether or not this dashboard is visible in the list of all dashboards.',
            ),
          ),
        ),
        roles: v.optional(
          v.array(
            v.pipe(
              v.nullable(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
              v.description(
                'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
              ),
            ),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))),
            v.description('Unique identifying part for the web address of the dashboard.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ id: v.number(), result: DashboardRestApiPutSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardPk: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ message: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardPkThumbnailDigest: t.procedure
    .input(v.object({ pk: v.pipe(v.number(), v.integer()), digest: v.string() }))
    .output(v.partial(v.object({ message: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
