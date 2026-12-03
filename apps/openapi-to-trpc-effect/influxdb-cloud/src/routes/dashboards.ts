import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CellSchema,
  CellWithViewPropertiesSchema,
  CellsSchema,
  CreateDashboardRequestSchema,
  DashboardSchema,
  DashboardWithViewPropertiesSchema,
  DashboardsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ViewPropertiesSchema,
  ViewSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardsRouter = t.router({
  getDashboardsDashboardID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardID: Schema.String,
          include: Schema.optionalKey(Schema.Literal('properties')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Union([DashboardSchema, DashboardWithViewPropertiesSchema])),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardID: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'optional, when provided will replace the name',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'optional, when provided will replace the description',
            }),
          ),
          cells: Schema.optionalKey(
            CellWithViewPropertiesSchema.annotate({
              description:
                'optional, when provided will replace all existing cells with the cells provided',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardsDashboardIDCells: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String, body: CellsSchema })),
    )
    .output(Schema.toStandardSchemaV1(DashboardSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDCells: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardID: Schema.String,
          name: Schema.optionalKey(Schema.String),
          x: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          y: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          w: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          h: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          usingView: Schema.optionalKey(
            Schema.String.annotate({ description: 'Makes a copy of the provided view.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CellSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDCellsCellID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardID: Schema.String, cellID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardIDCellsCellID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardID: Schema.String,
          cellID: Schema.String,
          x: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          y: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          w: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          h: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CellSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDCellsCellIDView: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardID: Schema.String, cellID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardIDCellsCellIDView: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardID: Schema.String,
          cellID: Schema.String,
          links: Schema.optionalKey(
            Schema.Struct({ self: Schema.optionalKey(Schema.String) }).annotate({ readOnly: true }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          name: Schema.String,
          properties: ViewPropertiesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ViewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardID: Schema.String,
          labelID: Schema.String.annotate({
            description: 'A label ID.\nSpecifies the label to attach.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardID: Schema.String, labelID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceMembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardID: Schema.String,
          id: Schema.String.annotate({
            description: 'The ID of the user to add to the resource.\n',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the user to add to the resource.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDMembersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userID: Schema.String, dashboardID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDOwners: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dashboardID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceOwnersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dashboardID: Schema.String,
          id: Schema.String.annotate({
            description: 'The ID of the user to add to the resource.\n',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the user to add to the resource.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceOwnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDOwnersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userID: Schema.String, dashboardID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboards: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          descending: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          owner: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Literals(['ID', 'CreatedAt', 'UpdatedAt'])),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DashboardsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboards: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDashboardRequestSchema))
    .output(
      Schema.toStandardSchemaV1(Schema.Union([DashboardSchema, DashboardWithViewPropertiesSchema])),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
