import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        workgroup_name: z.string().exactOptional(),
        workgroup_types: z.array(z.string()).exactOptional(),
      }),
    )
    .output(WorkgroupListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdAutomaticInvitations: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(AutomaticInvitationsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBillingRecipients: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(ContactsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBuyOrders: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(OrderWorkgroupLevelListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdBuyOrdersOrderId: t.procedure
    .input(z.object({ workgroup_id: z.string(), order_id: z.string() }))
    .output(OrderExpandWorkgroupLevelVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroups: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(ClientWorkgroupListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId: t.procedure
    .input(z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }))
    .output(ClientWorkgroupExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory: t.procedure
    .input(z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }))
    .output(ProjectCategoryListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields: t.procedure
    .input(z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }))
    .output(ProjectHomeUserFieldsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus: t.procedure
    .input(z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }))
    .output(ProjectStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdContacts: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(ContactsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdContactsUserId: t.procedure
    .input(z.object({ workgroup_id: z.string(), user_id: z.string() }))
    .output(UserDetailsExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdCustomTaskStatus: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(WgTaskStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdCustomTaskTypes: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskTypeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDeactivationReasons: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(DeactivationReasonListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDefaultTaskPriority: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskPriorityListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDefaultTaskStatus: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdDetail: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(WorkgroupExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdDetail: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        address_line1: z
          .string()
          .meta({ description: '', examples: ['sample address_line1'] })
          .exactOptional(),
        address_line2: z
          .string()
          .meta({ description: '', examples: ['sample address_line2'] })
          .exactOptional(),
        address_line3: z
          .string()
          .meta({ description: '', examples: ['sample address_line3'] })
          .exactOptional(),
        city: z
          .string()
          .meta({ description: '', examples: ['sample city'] })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: '', examples: ['sample country'] })
          .exactOptional(),
        custom_fields: z
          .array(CustomFieldPersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
        decimal_places: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        postal: z
          .string()
          .meta({ description: '', examples: ['sample postal'] })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: '', examples: ['sample state'] })
          .exactOptional(),
        workgroup_name: z
          .string()
          .meta({ description: '', examples: ['sample workgroup_name'] })
          .exactOptional(),
      }),
    )
    .output(WorkgroupHTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdExchangeRate: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(MultiExchangeRateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdExchangeRate: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        exchange_rates: z
          .array(MultiExchangeRatePersisitVOSchema)
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .output(HTTPStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdMyTimeCards: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(TimeCardListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId: t.procedure
    .input(z.object({ workgroup_id: z.string(), timeCard_id: z.string() }))
    .output(TimeCardDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProductTypes: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(WorkgroupAttributeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(WorkgroupAttributeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        enableDifferentiatePrdTypePreference: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        spec_prdType_list: z
          .array(SpecTypePersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .output(WgSpecPrdTypeRegPersistVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProfileImage: t.procedure
    .input(z.object({ workgroup_id: z.string(), body: z.file() }))
    .output(ProfileImageVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectCategory: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(ProjectCategoryListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectHomeUserFields: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(ProjectHomeUserFieldsListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectStatus: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(ProjectStatusListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjects: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(ProjectListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjects: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        client_account: z
          .string()
          .meta({ description: '', examples: ['sample client_account'] })
          .exactOptional(),
        client_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        client_workgroup_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        comments: z
          .string()
          .meta({ description: '', examples: ['sample comments'] })
          .exactOptional(),
        completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
        custom_fields: z
          .array(CustomFieldPersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
        deactivation_reason_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        is_hot: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        is_paper_direct: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        project_category_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        project_description: z
          .string()
          .meta({ description: '', examples: ['sample project_description'] })
          .exactOptional(),
        project_name: z
          .string()
          .meta({ description: '', examples: ['sample project_name'] })
          .exactOptional(),
        project_number: z
          .string()
          .meta({ description: '', examples: ['sample project_number'] })
          .exactOptional(),
        project_owner_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        project_status_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] }),
      }),
    )
    .output(ProjectVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(ProjectExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        client_account: z
          .string()
          .meta({ description: '', examples: ['sample client_account'] })
          .exactOptional(),
        client_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        client_workgroup_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        comments: z
          .string()
          .meta({ description: '', examples: ['sample comments'] })
          .exactOptional(),
        completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
        custom_fields: z
          .array(CustomFieldPersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
        deactivation_reason_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        is_hot: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        is_paper_direct: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        project_category_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        project_description: z
          .string()
          .meta({ description: '', examples: ['sample project_description'] })
          .exactOptional(),
        project_name: z
          .string()
          .meta({ description: '', examples: ['sample project_name'] })
          .exactOptional(),
        project_number: z
          .string()
          .meta({ description: '', examples: ['sample project_number'] })
          .exactOptional(),
        project_owner_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        project_status_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] }),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1WorkgroupsWorkgroupIdProjectsProjectId: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        client_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        client_workgroup_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        comments: z
          .string()
          .meta({ description: '', examples: ['sample comments'] })
          .exactOptional(),
        completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
        custom_fields: z
          .array(CustomFieldPersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
        deactivation_reason_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        is_active: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        is_hot: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        project_category_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        project_description: z
          .string()
          .meta({ description: '', examples: ['sample project_description'] })
          .exactOptional(),
        project_name: z
          .string()
          .meta({ description: '', examples: ['sample project_name'] })
          .exactOptional(),
        project_number: z
          .string()
          .meta({ description: '', examples: ['sample project_number'] })
          .exactOptional(),
        project_status_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(OrderListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        buyer_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        comments: z
          .string()
          .meta({ description: '', examples: ['sample comments'] })
          .exactOptional(),
        custom_fields: z
          .array(CustomFieldPersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
        invoice_or_billing_recipient: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        order_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
        order_items: z.array(OrderItemPersistVOSchema).meta({ description: '' }).exactOptional(),
        other_selection_reason: z
          .string()
          .meta({ description: '', examples: ['sample other_selection_reason'] })
          .exactOptional(),
        payment_method_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        payment_reference_no: z
          .string()
          .meta({ description: '', examples: ['sample payment_reference_no'] })
          .exactOptional(),
        sellOrder: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        shipping: BigDecimalSchema.exactOptional(),
        supplier_reference: z
          .string()
          .meta({ description: '', examples: ['sample supplier_reference'] })
          .exactOptional(),
        supplier_selection_reason_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        supplier_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        tax: z
          .string()
          .meta({ description: '', examples: ['sample tax'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: '', examples: ['sample title'] })
          .exactOptional(),
      }),
    )
    .output(OrderPOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }))
    .output(OrderDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        order_id: z.string(),
        action: z
          .string()
          .meta({ description: 'accept or reject', examples: ['sample action'] })
          .exactOptional(),
        budget_type_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        comments: z
          .string()
          .meta({ description: '', examples: ['sample comments'] })
          .exactOptional(),
        custom_fields: z
          .array(CustomFieldPersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
        order_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
        other_selection_reason: z
          .string()
          .meta({ description: '', examples: ['sample other_selection_reason'] })
          .exactOptional(),
        overs_percent: BigDecimalSchema.exactOptional(),
        payment_method_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        payment_reference_no: z
          .string()
          .meta({ description: '', examples: ['sample payment_reference_no'] })
          .exactOptional(),
        reject_reason: z
          .string()
          .meta({ description: '', examples: ['sample reject_reason'] })
          .exactOptional(),
        supplier_selection_reason_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        unders_percent: BigDecimalSchema.exactOptional(),
      }),
    )
    .output(OrderVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdChildren: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        childProjectIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: ['1'] }),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(EstimateListExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        comments: z
          .string()
          .meta({ description: '', examples: ['sample comments'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: '', examples: ['sample description'] })
          .exactOptional(),
        estimate_items: z.array(EstimateItemPOSchema).meta({ description: '' }).exactOptional(),
        estimate_title: z
          .string()
          .meta({ description: '', examples: ['sample estimate_title'] })
          .exactOptional(),
        expiration_date: z.iso.date().meta({ description: '' }).exactOptional(),
        owner_reference: z
          .string()
          .meta({ description: '', examples: ['sample owner_reference'] })
          .exactOptional(),
        rfe_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
      }),
    )
    .output(EstimatePOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), estimate_id: z.string() }))
    .output(EstimateExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }))
    .output(InvoiceDetailListExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), invoice_id: z.string() }))
    .output(InvoiceExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), invoice_id: z.string() }))
    .output(FileListResponseVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), user_id: z.string() }))
    .output(RoleListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }))
    .output(OrderDetailWithIndicatorVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        'quote_state_id, use filters={"quote_state_id":111111}': z.string().exactOptional(),
      }),
    )
    .output(QuoteListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), quote_id: z.string() }))
    .output(QuoteExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        quote_id: z.string(),
        action: z
          .string()
          .meta({ description: '', examples: ['sample action'] })
          .exactOptional(),
        po_number: z
          .string()
          .meta({ description: '', examples: ['sample po_number'] })
          .exactOptional(),
        state_change_comments: z
          .string()
          .meta({ description: '', examples: ['sample state_change_comments'] })
          .exactOptional(),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(RfeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        description: z
          .string()
          .meta({ description: '', examples: ['sample description'] })
          .exactOptional(),
        details: z
          .string()
          .meta({ description: '', examples: ['sample details'] })
          .exactOptional(),
        estimate_due_date: z.iso.date().meta({ description: '' }).exactOptional(),
        proposed_order_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
        rfe_number: z
          .string()
          .meta({ description: '', examples: ['sample rfe_number'] })
          .exactOptional(),
        rfe_title: z
          .string()
          .meta({ description: '', examples: ['sample rfe_title'] })
          .exactOptional(),
        specs: z.array(RfeSpecPOSchema).meta({ description: '' }).exactOptional(),
        supplier_user_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ examples: ['1'] }),
          )
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .output(RfqVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), rfe_id: z.string() }))
    .output(RfeExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(RfqListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), rfq_id: z.string() }))
    .output(RfqExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(OrderListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }))
    .output(OrderDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        order_id: z.string(),
        action: z
          .string()
          .meta({ description: 'accept or reject', examples: ['sample action'] })
          .exactOptional(),
        budget_type_field_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        comments: z
          .string()
          .meta({ description: '', examples: ['sample comments'] })
          .exactOptional(),
        custom_fields: z
          .array(CustomFieldPersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
        order_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
        other_selection_reason: z
          .string()
          .meta({ description: '', examples: ['sample other_selection_reason'] })
          .exactOptional(),
        overs_percent: BigDecimalSchema.exactOptional(),
        payment_method_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        payment_reference_no: z
          .string()
          .meta({ description: '', examples: ['sample payment_reference_no'] })
          .exactOptional(),
        reject_reason: z
          .string()
          .meta({ description: '', examples: ['sample reject_reason'] })
          .exactOptional(),
        supplier_selection_reason_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        unders_percent: BigDecimalSchema.exactOptional(),
      }),
    )
    .output(OrderVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(ShipmentListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        address_line1: z
          .string()
          .meta({ description: '', examples: ['sample address_line1'] })
          .exactOptional(),
        address_line2: z
          .string()
          .meta({ description: '', examples: ['sample address_line2'] })
          .exactOptional(),
        address_line3: z
          .string()
          .meta({ description: '', examples: ['sample address_line3'] })
          .exactOptional(),
        batch_label: z
          .string()
          .meta({ description: '', examples: ['sample batch_label'] })
          .exactOptional(),
        city: z
          .string()
          .meta({ description: '', examples: ['sample city'] })
          .exactOptional(),
        company_name: z
          .string()
          .meta({ description: '', examples: ['sample company_name'] })
          .exactOptional(),
        country_iso_code: z
          .string()
          .meta({ description: '', examples: ['sample country_iso_code'] })
          .exactOptional(),
        delivery_date: z.iso.date().meta({ description: '' }).exactOptional(),
        description_or_title: z
          .string()
          .meta({ description: '', examples: ['sample description_or_title'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: '', examples: ['sample email'] })
          .exactOptional(),
        first_name: z
          .string()
          .meta({ description: '', examples: ['sample first_name'] })
          .exactOptional(),
        inner_carton_label: z
          .string()
          .meta({ description: '', examples: ['sample inner_carton_label'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: '', examples: ['sample last_name'] })
          .exactOptional(),
        middle_name: z
          .string()
          .meta({ description: '', examples: ['sample middle_name'] })
          .exactOptional(),
        outer_carton_label: z
          .string()
          .meta({ description: '', examples: ['sample outer_carton_label'] })
          .exactOptional(),
        pallet_lablel: z
          .string()
          .meta({ description: '', examples: ['sample pallet_lablel'] })
          .exactOptional(),
        poof_type: z
          .string()
          .meta({ description: '', examples: ['sample poof_type'] })
          .exactOptional(),
        postal_code: z
          .string()
          .meta({ description: '', examples: ['sample postal_code'] })
          .exactOptional(),
        request_type: z
          .string()
          .meta({ description: '', examples: ['sample request_type'] })
          .exactOptional(),
        requested_quantity: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        shipment_custom_fields: z
          .array(CustomFieldPersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
        shipment_request_custom_fields: z
          .array(CustomFieldPersistVOSchema)
          .meta({ description: '' })
          .exactOptional(),
        shipping_carrier: z
          .string()
          .meta({ description: '', examples: ['sample shipping_carrier'] })
          .exactOptional(),
        shipping_instruction: z
          .string()
          .meta({ description: '', examples: ['sample shipping_instruction'] })
          .exactOptional(),
        shpping_method: z
          .string()
          .meta({ description: '', examples: ['sample shpping_method'] })
          .exactOptional(),
        spec_ids: z
          .string()
          .meta({ description: '', examples: ['sample spec_ids'] })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: '', examples: ['sample state'] })
          .exactOptional(),
        work_phone_number: z
          .string()
          .meta({ description: '', examples: ['sample work_phone_number'] })
          .exactOptional(),
        workgroup_name: z
          .string()
          .meta({ description: '', examples: ['sample workgroup_name'] })
          .exactOptional(),
      }),
    )
    .output(ShipmentLocationsPOSTResultVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), shipment_id: z.string() }))
    .output(ShipmentExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationId: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        shipment_id: z.string(),
        location_id: z.string(),
        due_date: z.iso.date().meta({ description: '' }).exactOptional(),
        qty_received: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        qty_requested: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        qty_shipped: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        received_date: z.iso.date().meta({ description: '' }).exactOptional(),
        shipped_date: z.iso.date().meta({ description: '' }).exactOptional(),
        shipping_cost: BigDecimalSchema.exactOptional(),
        type: z
          .string()
          .meta({ description: '', examples: ['sample type'] })
          .exactOptional(),
      }),
    )
    .output(HTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(SpecListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        jsonBody: z
          .boolean()
          .meta({ description: '', examples: ['false'] })
          .exactOptional(),
        product_type_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_1: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_2: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_3: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_4: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_5: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        sku: z
          .string()
          .meta({ description: '', examples: ['sample sku'] })
          .exactOptional(),
        spec_name: z
          .string()
          .meta({ description: '', examples: ['sample spec_name'] })
          .exactOptional(),
        spec_template_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        spec_type_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        versions: z.array(SpecVersionPersistVOSchema).meta({ description: '' }).exactOptional(),
      }),
    )
    .output(SpecVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }))
    .output(SpecListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        spec_id: z.string(),
        inks_and_paper: z.array(PropertyPersistVOSchema).meta({ description: '' }).exactOptional(),
        product_type_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_1: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_2: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_3: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_4: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        quantity_5: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        sku: z
          .string()
          .meta({ description: '', examples: ['sample sku'] })
          .exactOptional(),
        spec_name: z
          .string()
          .meta({ description: '', examples: ['sample spec_name'] })
          .exactOptional(),
      }),
    )
    .output(SpecHTTPStatusVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(TaskListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        actual_duration: z
          .number()
          .meta({ description: '', examples: ['1.1'] })
          .exactOptional(),
        actual_duration_hour: z
          .number()
          .meta({ description: '', examples: ['1.1'] })
          .exactOptional(),
        actual_end_date: z.iso.date().meta({ description: '' }).exactOptional(),
        actual_start_date: z.iso.date().meta({ description: '' }).exactOptional(),
        assign_to_user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        comments: z
          .string()
          .meta({ description: '', examples: ['sample comments'] })
          .exactOptional(),
        contributors: z
          .string()
          .meta({ description: '', examples: ['sample contributors'] })
          .exactOptional(),
        custom_status_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: '', examples: ['sample description'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: '', examples: ['sample name'] })
          .exactOptional(),
        percentage_complete: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        revised_duration: z
          .number()
          .meta({ description: '', examples: ['1.1'] })
          .exactOptional(),
        revised_duration_hour: z
          .number()
          .meta({ description: '', examples: ['1.1'] })
          .exactOptional(),
        revised_end_date: z.iso.date().meta({ description: '' }).exactOptional(),
        revised_start_date: z.iso.date().meta({ description: '' }).exactOptional(),
        status_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        task_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        task_type_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
      }),
    )
    .output(TaskCreatedVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), task_id: z.string() }))
    .output(TaskExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(TeamMemberListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(TeamMemberListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        role_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] }),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] }),
      }),
    )
    .output(TeamMemberBaseInfVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberId: t.procedure
    .input(
      z.object({ workgroup_id: z.string(), project_id: z.string(), teammember_id: z.string() }),
    )
    .output(TeamMemberBaseInfVOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdQuoteStates: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(ObjectStateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdQuotes: t.procedure
    .input(
      z.object({
        workgroup_id: z.string(),
        'quote_state_id, use filters={"quote_state_id":111111}': z.string().exactOptional(),
      }),
    )
    .output(QuoteOfWgLevelSimpleVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdReceivedTimeCards: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(TimeCardListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId: t.procedure
    .input(z.object({ workgroup_id: z.string(), timeCard_id: z.string() }))
    .output(TimeCardReceivedDetailVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSellOrders: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(OrderWorkgroupLevelListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSellOrdersOrderId: t.procedure
    .input(z.object({ workgroup_id: z.string(), order_id: z.string() }))
    .output(OrderExpandWorkgroupLevelVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTemplates: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(SpecTemplateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId: t.procedure
    .input(z.object({ workgroup_id: z.string(), spec_template_id: z.string() }))
    .output(SpecTemplateExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: t.procedure
    .input(z.object({ workgroup_id: z.string(), spec_type_id: z.string() }))
    .output(PropertyParamListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroups: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(SupplierWorkgroupListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId: t.procedure
    .input(z.object({ workgroup_id: z.string(), bu_supplier_workgroup_id: z.string() }))
    .output(SupplierWorkgroupExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTaskTypes: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskTypeListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTasks: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskWorkgroupLevelListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTasksTaskId: t.procedure
    .input(z.object({ workgroup_id: z.string(), task_id: z.string() }))
    .output(TaskExpandWorkgroupLevelVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTeamTemplates: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(TeamTemplateListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId: t.procedure
    .input(z.object({ workgroup_id: z.string(), team_template_id: z.string() }))
    .output(TeamTemplateExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdWorkgroupMembers: t.procedure
    .input(z.object({ workgroup_id: z.string() }))
    .output(WorkgroupMembersListVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkgroupsWorkgroupIdWorkgroupMembersUserId: t.procedure
    .input(z.object({ workgroup_id: z.string(), user_id: z.string() }))
    .output(UserDetailsExpandVOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
