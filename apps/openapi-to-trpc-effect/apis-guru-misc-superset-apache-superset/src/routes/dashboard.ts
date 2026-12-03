import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
            Schema.Array(DashboardRestApiGetListSchema).annotate({
              description: 'The result from the get list query',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboard: t.procedure
    .input(Schema.toStandardSchemaV1(DashboardRestApiPostSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(DashboardRestApiPostSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboard: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardInfo: t.procedure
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
  getDashboardExport: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDashboardFavoriteStatus: t.procedure
    .output(Schema.toStandardSchemaV1(GetFavStarIdsSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardImport: t.procedure
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardRelatedColumnName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ column_name: Schema.String })))
    .output(Schema.toStandardSchemaV1(RelatedResponseSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardIdOrSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(DashboardGetResponseSchemaSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardIdOrSlugCharts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(Schema.Array(ChartEntityResponseSchemaSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardIdOrSlugDatasets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id_or_slug: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(DashboardDatasetSchemaSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardPk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pk: Schema.Number.check(Schema.isInt()),
          css: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Override CSS for the dashboard.',
            }),
          ),
          dashboard_title: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
            ).annotate({ description: 'A title for the dashboard.' }),
          ),
          json_metadata: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'This JSON object is generated dynamically when clicking the save or overwrite button in the dashboard view. It is exposed here for reference and for power users who may want to alter  specific parameters.',
            }),
          ),
          owners: Schema.optionalKey(
            Schema.Array(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description:
                  'Owner are users ids allowed to delete or change this dashboard. If left empty you will be one of the owners of the dashboard.',
              }),
            ),
          ),
          position_json: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'This json object describes the positioning of the widgets in the dashboard. It is dynamically generated when adjusting the widgets size and positions by using drag & drop in the dashboard view',
            }),
          ),
          published: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Determines whether or not this dashboard is visible in the list of all dashboards.',
            }),
          ),
          roles: Schema.optionalKey(
            Schema.Array(
              Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                description:
                  'Roles is a list which defines access to the dashboard. These roles are always applied in addition to restrictions on dataset level access. If no roles defined then the dashboard is available to all roles.',
              }),
            ),
          ),
          slug: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 0, {
                  expected: 'a string of at least 0 characters',
                }),
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({
              description: 'Unique identifying part for the web address of the dashboard.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number),
          result: Schema.optionalKey(DashboardRestApiPutSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardPk: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pk: Schema.Number.check(Schema.isInt()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardPkThumbnailDigest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ pk: Schema.Number.check(Schema.isInt()), digest: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
