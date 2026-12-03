import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  getV1Countries: t.procedure.output(CountryListVOSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Workgroups: t.procedure
    .input(
      v.partial(v.object({ workgroup_name: v.string(), workgroup_types: v.array(v.string()) })),
    )
    .output(WorkgroupListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdAutomaticInvitations: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(AutomaticInvitationsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBillingRecipients: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(ContactsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBuyOrders: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(OrderWorkgroupLevelListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBuyOrdersOrderId: t.procedure
    .input(v.object({ workgroup_id: v.string(), order_id: v.string() }))
    .output(OrderExpandWorkgroupLevelVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroups: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(ClientWorkgroupListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId: t.procedure
    .input(v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() }))
    .output(ClientWorkgroupExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory: t.procedure
    .input(v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() }))
    .output(ProjectCategoryListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields: t.procedure
    .input(v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() }))
    .output(ProjectHomeUserFieldsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus: t.procedure
    .input(v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() }))
    .output(ProjectStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdContacts: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(ContactsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdContactsUserId: t.procedure
    .input(v.object({ workgroup_id: v.string(), user_id: v.string() }))
    .output(UserDetailsExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdCustomTaskStatus: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(WgTaskStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdCustomTaskTypes: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(TaskTypeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDeactivationReasons: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(DeactivationReasonListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDefaultTaskPriority: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(TaskPriorityListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDefaultTaskStatus: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(TaskStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDetail: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(WorkgroupExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdDetail: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        address_line1: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample address_line1'] })),
        ),
        address_line2: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample address_line2'] })),
        ),
        address_line3: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample address_line3'] })),
        ),
        city: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample city'] })),
        ),
        country: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample country'] })),
        ),
        custom_fields: v.optional(v.pipe(v.array(CustomFieldPersistVOSchema), v.description(''))),
        decimal_places: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        postal: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample postal'] })),
        ),
        state: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample state'] })),
        ),
        workgroup_name: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample workgroup_name'] }),
          ),
        ),
      }),
    )
    .output(WorkgroupHTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdExchangeRate: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(MultiExchangeRateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdExchangeRate: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        exchange_rates: v.optional(
          v.pipe(v.array(MultiExchangeRatePersisitVOSchema), v.description('')),
        ),
      }),
    )
    .output(HTTPStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdMyTimeCards: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(TimeCardListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId: t.procedure
    .input(v.object({ workgroup_id: v.string(), timeCard_id: v.string() }))
    .output(TimeCardDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProductTypes: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(WorkgroupAttributeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(WorkgroupAttributeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        enableDifferentiatePrdTypePreference: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        spec_prdType_list: v.optional(v.pipe(v.array(SpecTypePersistVOSchema), v.description(''))),
      }),
    )
    .output(WgSpecPrdTypeRegPersistVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProfileImage: t.procedure
    .input(v.object({ workgroup_id: v.string(), body: v.file() }))
    .output(ProfileImageVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectCategory: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(ProjectCategoryListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectHomeUserFields: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(ProjectHomeUserFieldsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectStatus: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(ProjectStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjects: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(ProjectListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjects: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        client_account: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample client_account'] }),
          ),
        ),
        client_user_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        client_workgroup_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        comments: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample comments'] })),
        ),
        completion_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        custom_fields: v.optional(v.pipe(v.array(CustomFieldPersistVOSchema), v.description(''))),
        deactivation_reason_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        is_active: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        is_hot: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        is_paper_direct: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        project_category_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        project_description: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample project_description'] }),
          ),
        ),
        project_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample project_name'] })),
        ),
        project_number: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample project_number'] }),
          ),
        ),
        project_owner_user_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        project_status_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    )
    .output(ProjectVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(ProjectExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        client_account: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample client_account'] }),
          ),
        ),
        client_user_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        client_workgroup_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        comments: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample comments'] })),
        ),
        completion_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        custom_fields: v.optional(v.pipe(v.array(CustomFieldPersistVOSchema), v.description(''))),
        deactivation_reason_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        is_active: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        is_hot: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        is_paper_direct: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        project_category_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        project_description: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample project_description'] }),
          ),
        ),
        project_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample project_name'] })),
        ),
        project_number: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample project_number'] }),
          ),
        ),
        project_owner_user_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        project_status_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        client_user_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        client_workgroup_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        comments: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample comments'] })),
        ),
        completion_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        custom_fields: v.optional(v.pipe(v.array(CustomFieldPersistVOSchema), v.description(''))),
        deactivation_reason_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        is_active: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        is_hot: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        project_category_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        project_description: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample project_description'] }),
          ),
        ),
        project_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample project_name'] })),
        ),
        project_number: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample project_number'] }),
          ),
        ),
        project_status_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(OrderListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        buyer_user_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        comments: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample comments'] })),
        ),
        custom_fields: v.optional(v.pipe(v.array(CustomFieldPersistVOSchema), v.description(''))),
        invoice_or_billing_recipient: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        order_completion_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        order_items: v.optional(v.pipe(v.array(OrderItemPersistVOSchema), v.description(''))),
        other_selection_reason: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample other_selection_reason'] }),
          ),
        ),
        payment_method_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        payment_reference_no: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample payment_reference_no'] }),
          ),
        ),
        sellOrder: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        shipping: v.optional(BigDecimalSchema),
        supplier_reference: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample supplier_reference'] }),
          ),
        ),
        supplier_selection_reason_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        supplier_user_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        tax: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample tax'] })),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample title'] })),
        ),
      }),
    )
    .output(OrderPOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }))
    .output(OrderDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        order_id: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('accept or reject'),
            v.metadata({ examples: ['sample action'] }),
          ),
        ),
        budget_type_field_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        comments: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample comments'] })),
        ),
        custom_fields: v.optional(v.pipe(v.array(CustomFieldPersistVOSchema), v.description(''))),
        order_completion_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        other_selection_reason: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample other_selection_reason'] }),
          ),
        ),
        overs_percent: v.optional(BigDecimalSchema),
        payment_method_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        payment_reference_no: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample payment_reference_no'] }),
          ),
        ),
        reject_reason: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample reject_reason'] })),
        ),
        supplier_selection_reason_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        unders_percent: v.optional(BigDecimalSchema),
      }),
    )
    .output(OrderVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdChildren: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        childProjectIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: ['1'] }),
              ),
            ),
            v.description(''),
          ),
        ),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(EstimateListExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        comments: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample comments'] })),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample description'] })),
        ),
        estimate_items: v.optional(v.pipe(v.array(EstimateItemPOSchema), v.description(''))),
        estimate_title: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample estimate_title'] }),
          ),
        ),
        expiration_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        owner_reference: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample owner_reference'] }),
          ),
        ),
        rfe_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    )
    .output(EstimatePOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), estimate_id: v.string() }))
    .output(EstimateExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }))
    .output(InvoiceDetailListExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), invoice_id: v.string() }))
    .output(InvoiceExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), invoice_id: v.string() }))
    .output(FileListResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), user_id: v.string() }))
    .output(RoleListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }))
    .output(OrderDetailWithIndicatorVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        'quote_state_id, use filters={"quote_state_id":111111}': v.optional(v.string()),
      }),
    )
    .output(QuoteListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), quote_id: v.string() }))
    .output(QuoteExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        quote_id: v.string(),
        action: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample action'] })),
        ),
        po_number: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample po_number'] })),
        ),
        state_change_comments: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample state_change_comments'] }),
          ),
        ),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(RfeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample description'] })),
        ),
        details: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample details'] })),
        ),
        estimate_due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        proposed_order_completion_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        rfe_number: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample rfe_number'] })),
        ),
        rfe_title: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample rfe_title'] })),
        ),
        specs: v.optional(v.pipe(v.array(RfeSpecPOSchema), v.description(''))),
        supplier_user_ids: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: ['1'] }),
              ),
            ),
            v.description(''),
          ),
        ),
      }),
    )
    .output(RfqVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), rfe_id: v.string() }))
    .output(RfeExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(RfqListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), rfq_id: v.string() }))
    .output(RfqExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(OrderListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }))
    .output(OrderDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        order_id: v.string(),
        action: v.optional(
          v.pipe(
            v.string(),
            v.description('accept or reject'),
            v.metadata({ examples: ['sample action'] }),
          ),
        ),
        budget_type_field_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        comments: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample comments'] })),
        ),
        custom_fields: v.optional(v.pipe(v.array(CustomFieldPersistVOSchema), v.description(''))),
        order_completion_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        other_selection_reason: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample other_selection_reason'] }),
          ),
        ),
        overs_percent: v.optional(BigDecimalSchema),
        payment_method_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        payment_reference_no: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample payment_reference_no'] }),
          ),
        ),
        reject_reason: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample reject_reason'] })),
        ),
        supplier_selection_reason_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        unders_percent: v.optional(BigDecimalSchema),
      }),
    )
    .output(OrderVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(ShipmentListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        address_line1: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample address_line1'] })),
        ),
        address_line2: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample address_line2'] })),
        ),
        address_line3: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample address_line3'] })),
        ),
        batch_label: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample batch_label'] })),
        ),
        city: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample city'] })),
        ),
        company_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample company_name'] })),
        ),
        country_iso_code: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample country_iso_code'] }),
          ),
        ),
        delivery_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        description_or_title: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample description_or_title'] }),
          ),
        ),
        email: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample email'] })),
        ),
        first_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample first_name'] })),
        ),
        inner_carton_label: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample inner_carton_label'] }),
          ),
        ),
        last_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample last_name'] })),
        ),
        middle_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample middle_name'] })),
        ),
        outer_carton_label: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample outer_carton_label'] }),
          ),
        ),
        pallet_lablel: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample pallet_lablel'] })),
        ),
        poof_type: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample poof_type'] })),
        ),
        postal_code: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample postal_code'] })),
        ),
        request_type: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample request_type'] })),
        ),
        requested_quantity: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        shipment_custom_fields: v.optional(
          v.pipe(v.array(CustomFieldPersistVOSchema), v.description('')),
        ),
        shipment_request_custom_fields: v.optional(
          v.pipe(v.array(CustomFieldPersistVOSchema), v.description('')),
        ),
        shipping_carrier: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample shipping_carrier'] }),
          ),
        ),
        shipping_instruction: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample shipping_instruction'] }),
          ),
        ),
        shpping_method: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample shpping_method'] }),
          ),
        ),
        spec_ids: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample spec_ids'] })),
        ),
        state: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample state'] })),
        ),
        work_phone_number: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample work_phone_number'] }),
          ),
        ),
        workgroup_name: v.optional(
          v.pipe(
            v.string(),
            v.description(''),
            v.metadata({ examples: ['sample workgroup_name'] }),
          ),
        ),
      }),
    )
    .output(ShipmentLocationsPOSTResultVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), shipment_id: v.string() }))
    .output(ShipmentExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationId: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        shipment_id: v.string(),
        location_id: v.string(),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        qty_received: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        qty_requested: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        qty_shipped: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        received_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        shipped_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        shipping_cost: v.optional(BigDecimalSchema),
        type: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample type'] })),
        ),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(SpecListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        jsonBody: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        product_type_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_1: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_2: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_3: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_4: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_5: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        sku: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample sku'] })),
        ),
        spec_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample spec_name'] })),
        ),
        spec_template_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        spec_type_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        versions: v.optional(v.pipe(v.array(SpecVersionPersistVOSchema), v.description(''))),
      }),
    )
    .output(SpecVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }))
    .output(SpecListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        spec_id: v.string(),
        inks_and_paper: v.optional(v.pipe(v.array(PropertyPersistVOSchema), v.description(''))),
        product_type_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_1: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_2: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_3: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_4: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        quantity_5: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        sku: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample sku'] })),
        ),
        spec_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample spec_name'] })),
        ),
      }),
    )
    .output(SpecHTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(TaskListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        actual_duration: v.optional(
          v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        ),
        actual_duration_hour: v.optional(
          v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        ),
        actual_end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        actual_start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        assign_to_user_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        comments: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample comments'] })),
        ),
        contributors: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample contributors'] })),
        ),
        custom_status_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample description'] })),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample name'] })),
        ),
        percentage_complete: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        revised_duration: v.optional(
          v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        ),
        revised_duration_hour: v.optional(
          v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        ),
        revised_end_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        revised_start_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(''),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        task_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        task_type_id: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(''),
            v.metadata({ examples: ['1'] }),
          ),
        ),
      }),
    )
    .output(TaskCreatedVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), task_id: v.string() }))
    .output(TaskExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(TeamMemberListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
    .output(TeamMemberListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        role_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    )
    .output(TeamMemberBaseInfVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberId: t.procedure
    .input(
      v.object({ workgroup_id: v.string(), project_id: v.string(), teammember_id: v.string() }),
    )
    .output(TeamMemberBaseInfVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdQuoteStates: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(ObjectStateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdQuotes: t.procedure
    .input(
      v.object({
        workgroup_id: v.string(),
        'quote_state_id, use filters={"quote_state_id":111111}': v.optional(v.string()),
      }),
    )
    .output(QuoteOfWgLevelSimpleVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdReceivedTimeCards: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(TimeCardListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId: t.procedure
    .input(v.object({ workgroup_id: v.string(), timeCard_id: v.string() }))
    .output(TimeCardReceivedDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSellOrders: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(OrderWorkgroupLevelListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSellOrdersOrderId: t.procedure
    .input(v.object({ workgroup_id: v.string(), order_id: v.string() }))
    .output(OrderExpandWorkgroupLevelVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTemplates: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(SpecTemplateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId: t.procedure
    .input(v.object({ workgroup_id: v.string(), spec_template_id: v.string() }))
    .output(SpecTemplateExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: t.procedure
    .input(v.object({ workgroup_id: v.string(), spec_type_id: v.string() }))
    .output(PropertyParamListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroups: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(SupplierWorkgroupListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId: t.procedure
    .input(v.object({ workgroup_id: v.string(), bu_supplier_workgroup_id: v.string() }))
    .output(SupplierWorkgroupExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTaskTypes: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(TaskTypeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTasks: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(TaskWorkgroupLevelListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTasksTaskId: t.procedure
    .input(v.object({ workgroup_id: v.string(), task_id: v.string() }))
    .output(TaskExpandWorkgroupLevelVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTeamTemplates: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(TeamTemplateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId: t.procedure
    .input(v.object({ workgroup_id: v.string(), team_template_id: v.string() }))
    .output(TeamTemplateExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdWorkgroupMembers: t.procedure
    .input(v.object({ workgroup_id: v.string() }))
    .output(WorkgroupMembersListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdWorkgroupMembersUserId: t.procedure
    .input(v.object({ workgroup_id: v.string(), user_id: v.string() }))
    .output(UserDetailsExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
