import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  AutomaticInvitationsListVOSchema,
  BigDecimalSchema,
  ClientWorkgroupExpandVOSchema,
  ClientWorkgroupListVOSchema,
  ContactsListVOSchema,
  CountryListVOSchema,
  CustomFieldPersistVOSchema,
  DeactivationReasonListVOSchema,
  EstimateExpandVOSchema,
  EstimateItemPOSchema,
  EstimateListExpandVOSchema,
  EstimatePOSchema,
  FileListResponseVOSchema,
  HTTPStatusSchema,
  HTTPStatusVOSchema,
  InvoiceDetailListExpandVOSchema,
  InvoiceExpandVOSchema,
  MultiExchangeRateListVOSchema,
  MultiExchangeRatePersisitVOSchema,
  ObjectStateListVOSchema,
  OrderDetailVOSchema,
  OrderDetailWithIndicatorVOSchema,
  OrderExpandWorkgroupLevelVOSchema,
  OrderItemPersistVOSchema,
  OrderListVOSchema,
  OrderPOSchema,
  OrderVOSchema,
  OrderWorkgroupLevelListVOSchema,
  ProfileImageVOSchema,
  ProjectCategoryListVOSchema,
  ProjectExpandVOSchema,
  ProjectHomeUserFieldsListVOSchema,
  ProjectListVOSchema,
  ProjectStatusListVOSchema,
  ProjectVOSchema,
  PropertyParamListVOSchema,
  PropertyPersistVOSchema,
  QuoteExpandVOSchema,
  QuoteListVOSchema,
  QuoteOfWgLevelSimpleVOSchema,
  RfeExpandVOSchema,
  RfeListVOSchema,
  RfeSpecPOSchema,
  RfqExpandVOSchema,
  RfqListVOSchema,
  RfqVOSchema,
  RoleListVOSchema,
  ShipmentExpandVOSchema,
  ShipmentListVOSchema,
  ShipmentLocationsPOSTResultVOSchema,
  SpecHTTPStatusVOSchema,
  SpecListVOSchema,
  SpecTemplateExpandVOSchema,
  SpecTemplateListVOSchema,
  SpecTypePersistVOSchema,
  SpecVOSchema,
  SpecVersionPersistVOSchema,
  SupplierWorkgroupExpandVOSchema,
  SupplierWorkgroupListVOSchema,
  TaskCreatedVOSchema,
  TaskExpandVOSchema,
  TaskExpandWorkgroupLevelVOSchema,
  TaskListVOSchema,
  TaskPriorityListVOSchema,
  TaskStatusListVOSchema,
  TaskTypeListVOSchema,
  TaskWorkgroupLevelListVOSchema,
  TeamMemberBaseInfVOSchema,
  TeamMemberListVOSchema,
  TeamTemplateExpandVOSchema,
  TeamTemplateListVOSchema,
  TimeCardDetailVOSchema,
  TimeCardListVOSchema,
  TimeCardReceivedDetailVOSchema,
  UserDetailsExpandVOSchema,
  WgSpecPrdTypeRegPersistVOSchema,
  WgTaskStatusListVOSchema,
  WorkgroupAttributeListVOSchema,
  WorkgroupExpandVOSchema,
  WorkgroupHTTPStatusVOSchema,
  WorkgroupListVOSchema,
  WorkgroupMembersListVOSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Countries: t.procedure.output(Schema.toStandardSchemaV1(CountryListVOSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Workgroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_name: Schema.optionalKey(Schema.String),
          workgroup_types: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkgroupListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdAutomaticInvitations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBillingRecipients: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactsListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBuyOrders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBuyOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, order_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectStatusListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdContacts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ContactsListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdContactsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdCustomTaskStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WgTaskStatusListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdCustomTaskTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskTypeListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDeactivationReasons: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeactivationReasonListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDefaultTaskPriority: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskPriorityListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDefaultTaskStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskStatusListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDetail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkgroupExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdDetail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          address_line1: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample address_line1'],
            }),
          ),
          address_line2: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample address_line2'],
            }),
          ),
          address_line3: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample address_line3'],
            }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample city'] }),
          ),
          country: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample country'] }),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
          ),
          decimal_places: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          postal: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample postal'] }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample state'] }),
          ),
          workgroup_name: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample workgroup_name'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdExchangeRate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdExchangeRate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          exchange_rates: Schema.optionalKey(
            Schema.Array(MultiExchangeRatePersisitVOSchema).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HTTPStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdMyTimeCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TimeCardListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, timeCard_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimeCardDetailVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProductTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          enableDifferentiatePrdTypePreference: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          spec_prdType_list: Schema.optionalKey(
            Schema.Array(SpecTypePersistVOSchema).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProfileImage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, body: Schema.instanceOf(File) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProfileImageVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectCategory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectCategoryListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectHomeUserFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectStatusListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjects: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProjectListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          client_account: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample client_account'],
            }),
          ),
          client_user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          client_workgroup_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
          ),
          completion_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
          ),
          deactivation_reason_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          is_hot: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          is_paper_direct: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          project_category_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          project_description: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample project_description'],
            }),
          ),
          project_name: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample project_name'],
            }),
          ),
          project_number: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample project_number'],
            }),
          ),
          project_owner_user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          project_status_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: '', jsonSchemaExamples: ['1'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          client_account: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample client_account'],
            }),
          ),
          client_user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          client_workgroup_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
          ),
          completion_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
          ),
          deactivation_reason_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          is_hot: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          is_paper_direct: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          project_category_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          project_description: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample project_description'],
            }),
          ),
          project_name: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample project_name'],
            }),
          ),
          project_number: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample project_number'],
            }),
          ),
          project_owner_user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          project_status_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: '', jsonSchemaExamples: ['1'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HTTPStatusVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HTTPStatusVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          client_user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          client_workgroup_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
          ),
          completion_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
          ),
          deactivation_reason_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          is_active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          is_hot: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          project_category_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          project_description: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample project_description'],
            }),
          ),
          project_name: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample project_name'],
            }),
          ),
          project_number: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample project_number'],
            }),
          ),
          project_status_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HTTPStatusVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          buyer_user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
          ),
          invoice_or_billing_recipient: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          order_completion_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          order_items: Schema.optionalKey(
            Schema.Array(OrderItemPersistVOSchema).annotate({ description: '' }),
          ),
          other_selection_reason: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample other_selection_reason'],
            }),
          ),
          payment_method_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          payment_reference_no: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample payment_reference_no'],
            }),
          ),
          sellOrder: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          shipping: Schema.optionalKey(BigDecimalSchema),
          supplier_reference: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample supplier_reference'],
            }),
          ),
          supplier_selection_reason_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          supplier_user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          tax: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample tax'] }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample title'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderPOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderDetailVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'accept or reject',
              jsonSchemaExamples: ['sample action'],
            }),
          ),
          budget_type_field_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
          ),
          order_completion_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          other_selection_reason: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample other_selection_reason'],
            }),
          ),
          overs_percent: Schema.optionalKey(BigDecimalSchema),
          payment_method_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          payment_reference_no: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample payment_reference_no'],
            }),
          ),
          reject_reason: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample reject_reason'],
            }),
          ),
          supplier_selection_reason_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          unders_percent: Schema.optionalKey(BigDecimalSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdChildren: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          childProjectIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ jsonSchemaExamples: ['1'] }),
            ).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HTTPStatusVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EstimateListExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
          ),
          estimate_items: Schema.optionalKey(
            Schema.Array(EstimateItemPOSchema).annotate({ description: '' }),
          ),
          estimate_title: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample estimate_title'],
            }),
          ),
          expiration_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          owner_reference: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample owner_reference'],
            }),
          ),
          rfe_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EstimatePOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          estimate_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EstimateExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          invoice_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          invoice_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileListResponseVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          user_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          'quote_state_id, use filters={"quote_state_id":111111}': Schema.optionalKey(
            Schema.String,
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          quote_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          quote_id: Schema.String,
          action: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample action'] }),
          ),
          po_number: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample po_number'] }),
          ),
          state_change_comments: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample state_change_comments'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HTTPStatusVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RfeListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
          ),
          details: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample details'] }),
          ),
          estimate_due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          proposed_order_completion_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          rfe_number: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample rfe_number'] }),
          ),
          rfe_title: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample rfe_title'] }),
          ),
          specs: Schema.optionalKey(Schema.Array(RfeSpecPOSchema).annotate({ description: '' })),
          supplier_user_ids: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({ jsonSchemaExamples: ['1'] }),
            ).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RfqVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          rfe_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RfeExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RfqListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          rfq_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RfqExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderDetailVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          order_id: Schema.String,
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'accept or reject',
              jsonSchemaExamples: ['sample action'],
            }),
          ),
          budget_type_field_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
          ),
          custom_fields: Schema.optionalKey(
            Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
          ),
          order_completion_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          other_selection_reason: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample other_selection_reason'],
            }),
          ),
          overs_percent: Schema.optionalKey(BigDecimalSchema),
          payment_method_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          payment_reference_no: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample payment_reference_no'],
            }),
          ),
          reject_reason: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample reject_reason'],
            }),
          ),
          supplier_selection_reason_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          unders_percent: Schema.optionalKey(BigDecimalSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShipmentListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          address_line1: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample address_line1'],
            }),
          ),
          address_line2: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample address_line2'],
            }),
          ),
          address_line3: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample address_line3'],
            }),
          ),
          batch_label: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample batch_label'] }),
          ),
          city: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample city'] }),
          ),
          company_name: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample company_name'],
            }),
          ),
          country_iso_code: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample country_iso_code'],
            }),
          ),
          delivery_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          description_or_title: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample description_or_title'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample email'] }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample first_name'] }),
          ),
          inner_carton_label: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample inner_carton_label'],
            }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample last_name'] }),
          ),
          middle_name: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample middle_name'] }),
          ),
          outer_carton_label: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample outer_carton_label'],
            }),
          ),
          pallet_lablel: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample pallet_lablel'],
            }),
          ),
          poof_type: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample poof_type'] }),
          ),
          postal_code: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample postal_code'] }),
          ),
          request_type: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample request_type'],
            }),
          ),
          requested_quantity: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          shipment_custom_fields: Schema.optionalKey(
            Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
          ),
          shipment_request_custom_fields: Schema.optionalKey(
            Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
          ),
          shipping_carrier: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample shipping_carrier'],
            }),
          ),
          shipping_instruction: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample shipping_instruction'],
            }),
          ),
          shpping_method: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample shpping_method'],
            }),
          ),
          spec_ids: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_ids'] }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample state'] }),
          ),
          work_phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample work_phone_number'],
            }),
          ),
          workgroup_name: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample workgroup_name'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          shipment_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShipmentExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          shipment_id: Schema.String,
          location_id: Schema.String,
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          qty_received: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          qty_requested: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          qty_shipped: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          received_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          shipped_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          shipping_cost: Schema.optionalKey(BigDecimalSchema),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample type'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HTTPStatusVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          jsonBody: Schema.optionalKey(
            Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
          ),
          product_type_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_1: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_2: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_3: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_4: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_5: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample sku'] }),
          ),
          spec_name: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
          ),
          spec_template_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          spec_type_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          versions: Schema.optionalKey(
            Schema.Array(SpecVersionPersistVOSchema).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          spec_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          spec_id: Schema.String,
          inks_and_paper: Schema.optionalKey(
            Schema.Array(PropertyPersistVOSchema).annotate({ description: '' }),
          ),
          product_type_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_1: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_2: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_3: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_4: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          quantity_5: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          sku: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample sku'] }),
          ),
          spec_name: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          actual_duration: Schema.optionalKey(
            Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
          ),
          actual_duration_hour: Schema.optionalKey(
            Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
          ),
          actual_end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          actual_start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          assign_to_user_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          comments: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
          ),
          contributors: Schema.optionalKey(
            Schema.String.annotate({
              description: '',
              jsonSchemaExamples: ['sample contributors'],
            }),
          ),
          custom_status_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample name'] }),
          ),
          percentage_complete: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          priority: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          revised_duration: Schema.optionalKey(
            Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
          ),
          revised_duration_hour: Schema.optionalKey(
            Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
          ),
          revised_end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          revised_start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '' }),
          ),
          status_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          task_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
          task_type_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskCreatedVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          task_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMemberListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMemberListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          role_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: '', jsonSchemaExamples: ['1'] }),
          user_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: '', jsonSchemaExamples: ['1'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          project_id: Schema.String,
          teammember_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdQuoteStates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ObjectStateListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdQuotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workgroup_id: Schema.String,
          'quote_state_id, use filters={"quote_state_id":111111}': Schema.optionalKey(
            Schema.String,
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdReceivedTimeCards: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TimeCardListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, timeCard_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSellOrders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSellOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, order_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SpecTemplateListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, spec_template_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, spec_type_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PropertyParamListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, bu_supplier_workgroup_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTaskTypes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskTypeListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTasks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, task_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTeamTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamTemplateListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, team_template_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdWorkgroupMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdWorkgroupMembersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workgroup_id: Schema.String, user_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDetailsExpandVOSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
