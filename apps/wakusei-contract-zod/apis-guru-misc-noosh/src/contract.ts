import { oc } from '@orpc/contract'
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
  FileResponseVOSchema,
  FileTagResponseVOSchema,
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
  SpecTypeFieldsListVOSchema,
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
  V1x1InvitedTeamMemberResultsVOSchema,
  V1x1ProperyPOSchema,
  V1x1SpecExpandVOSchema,
  WgSpecPrdTypeRegPersistVOSchema,
  WgTaskStatusListVOSchema,
  WorkgroupAttributeListVOSchema,
  WorkgroupExpandVOSchema,
  WorkgroupHTTPStatusVOSchema,
  WorkgroupListVOSchema,
  WorkgroupMembersListVOSchema,
} from './components'

export const contract = {
  get11WorkgroupsWorkgroupIdProjectsProjectIdFileTags: oc
    .route({
      method: 'GET',
      path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/fileTags',
      tags: ['File'],
      summary: 'List Tags from Workgroup and Project.',
      description: 'List Tags from Workgroup and Project.',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(FileTagResponseVOSchema),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFiles: oc
    .route({
      method: 'GET',
      path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files',
      tags: ['File'],
      summary: 'List Files from Project.  Works for Regular and Remote Files',
      description: 'List Files from Project.  Works for Regular and Remote Files',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(FileResponseVOSchema),
  post11WorkgroupsWorkgroupIdProjectsProjectIdFiles: oc
    .route({
      method: 'POST',
      path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files',
      tags: ['File'],
      summary: 'Upload File to Project.  A multipart/form-data request with a name "file"',
      description: 'Upload File to Project.  A multipart/form-data request with a name "file"',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(FileResponseVOSchema),
  get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileId: oc
    .route({
      method: 'GET',
      path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/files/{file_id}',
      tags: ['File'],
      summary: 'Get File from Project.  Works for Regular and Remote Files',
      description: 'Get File from Project.  Works for Regular and Remote Files',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), file_id: z.string() }))
    .output(FileResponseVOSchema),
  get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: oc
    .route({
      method: 'GET',
      path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
      tags: ['Spec'],
      summary: 'List a specific spec of project Level',
      description: 'List a specific spec of project Level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }))
    .output(V1x1SpecExpandVOSchema),
  put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: oc
    .route({
      method: 'PUT',
      path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
      tags: ['Spec'],
      summary: 'Update a specific Spec',
      description: 'Update a specific Spec',
      successDescription: 'Successful updated',
    })
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        spec_id: z.string(),
        first_level_custom_fields: V1x1ProperyPOSchema.exactOptional(),
        header_custom_fields: V1x1ProperyPOSchema.exactOptional(),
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
        second_level_custom_fields: z
          .array(V1x1ProperyPOSchema)
          .meta({ description: '' })
          .exactOptional(),
        sku: z
          .string()
          .meta({ description: '', examples: ['sample sku'] })
          .exactOptional(),
        spec_name: z
          .string()
          .meta({ description: '', examples: ['sample spec_name'] })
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
    .output(SpecHTTPStatusVOSchema),
  post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: oc
    .route({
      method: 'POST',
      path: '/1.1/workgroups/{workgroup_id}/projects/{project_id}/teammembers',
      tags: ['Team Member'],
      summary: 'Invite a team member or all the members of team template for the specific project.',
      description:
        'Invite a team member or all the members of team template for the specific project.',
      successDescription: 'Successful retrieval',
    })
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        role_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        team_template_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
        user_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: '', examples: ['1'] })
          .exactOptional(),
      }),
    )
    .output(V1x1InvitedTeamMemberResultsVOSchema),
  get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: oc
    .route({
      method: 'GET',
      path: '/1.1/workgroups/{workgroup_id}/specTypes/{spec_type_id}/specTypeFields',
      tags: ['Spec'],
      summary: 'Get Spec Type Fields',
      description: 'Get Spec Type Fields',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), spec_type_id: z.string() }))
    .output(SpecTypeFieldsListVOSchema),
  getV1Countries: oc
    .route({
      method: 'GET',
      path: '/v1/countries',
      tags: ['Country'],
      summary: 'List all countries',
      description: 'List all countries',
      successDescription: 'Successful retrieval',
    })
    .output(CountryListVOSchema),
  getV1Workgroups: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups',
      tags: ['Workgroup'],
      summary: 'List the workgroups',
      description: 'List the workgroups',
      successDescription: 'Successful retrieval',
    })
    .input(
      z.object({
        workgroup_name: z.string().exactOptional(),
        workgroup_types: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(WorkgroupListVOSchema),
  getV1WorkgroupsWorkgroupIdAutomaticInvitations: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/automaticInvitations',
      tags: ['My Info'],
      summary: "List current user's automatic invitations info ",
      description: "List current user's automatic invitations info ",
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(AutomaticInvitationsListVOSchema),
  getV1WorkgroupsWorkgroupIdBillingRecipients: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/billingRecipients',
      tags: ['Contact'],
      summary: 'List Billing Recipients',
      description: 'List Billing Recipients',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(ContactsListVOSchema),
  getV1WorkgroupsWorkgroupIdBuyOrders: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/buyOrders',
      tags: ['Order'],
      summary: 'List the buy orders of workgroup',
      description: 'List the buy orders of workgroup',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(OrderWorkgroupLevelListVOSchema),
  getV1WorkgroupsWorkgroupIdBuyOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/buyOrders/{order_id}',
      tags: ['Order'],
      summary: 'Get a specific buy order of workgroup',
      description: 'Get a specific buy order of workgroup',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), order_id: z.string() }))
    .output(OrderExpandWorkgroupLevelVOSchema),
  getV1WorkgroupsWorkgroupIdClientWorkgroups: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/clientWorkgroups',
      tags: ['Workgroup'],
      summary: 'List client workgroups',
      description: 'List client workgroups',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(ClientWorkgroupListVOSchema),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}',
      tags: ['Workgroup'],
      summary: 'Get a specific client workgroups',
      description: 'Get a specific client workgroups',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }))
    .output(ClientWorkgroupExpandVOSchema),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectCategory',
      tags: ['Project Category'],
      summary: 'List the project categories of client side',
      description: 'List the project categories of client side',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }))
    .output(ProjectCategoryListVOSchema),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectHomeUserFields',
      tags: ['User Fields'],
      summary: 'List projec home user fields of client workgroup',
      description: 'List projec home user fields of client workgroup',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }))
    .output(ProjectHomeUserFieldsListVOSchema),
  getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectStatus',
      tags: ['Project Status'],
      summary: 'List the project status of client',
      description: 'List the project status of client',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }))
    .output(ProjectStatusListVOSchema),
  getV1WorkgroupsWorkgroupIdContacts: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/contacts',
      tags: ['Contact'],
      summary: 'List the contacts',
      description: 'List the contacts',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(ContactsListVOSchema),
  getV1WorkgroupsWorkgroupIdContactsUserId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/contacts/{user_id}',
      tags: ['Contact'],
      summary: 'Contact Info',
      description: 'Contact Info',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), user_id: z.string() }))
    .output(UserDetailsExpandVOSchema),
  getV1WorkgroupsWorkgroupIdCustomTaskStatus: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/customTaskStatus',
      tags: ['Task'],
      summary: 'Get custom task status of workgroup level',
      description: 'Get custom task status of workgroup level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(WgTaskStatusListVOSchema),
  getV1WorkgroupsWorkgroupIdCustomTaskTypes: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/customTaskTypes',
      tags: ['Task'],
      summary: 'Get custom task types of workgroup level',
      description: 'Get custom task types of workgroup level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskTypeListVOSchema),
  getV1WorkgroupsWorkgroupIdDeactivationReasons: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/deactivationReasons',
      tags: ['Deactivation Reason'],
      summary: 'List all deactivation reasons',
      description: 'List all deactivation reasons',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(DeactivationReasonListVOSchema),
  getV1WorkgroupsWorkgroupIdDefaultTaskPriority: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/defaultTaskPriority',
      tags: ['Task'],
      summary: 'Get default task priority list',
      description: 'Get default task priority list',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskPriorityListVOSchema),
  getV1WorkgroupsWorkgroupIdDefaultTaskStatus: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/defaultTaskStatus',
      tags: ['Task'],
      summary: 'Get default task status list',
      description: 'Get default task status list',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskStatusListVOSchema),
  getV1WorkgroupsWorkgroupIdDetail: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/detail',
      tags: ['Workgroup'],
      summary: 'Detail workgroup info',
      description: 'Detail workgroup info',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(WorkgroupExpandVOSchema),
  putV1WorkgroupsWorkgroupIdDetail: oc
    .route({
      method: 'PUT',
      path: '/v1/workgroups/{workgroup_id}/detail',
      tags: ['Workgroup'],
      summary: 'Update a specific Workgroup',
      description: 'Update a specific Workgroup',
      successDescription: 'Successful updated',
    })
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
    .output(WorkgroupHTTPStatusVOSchema),
  getV1WorkgroupsWorkgroupIdExchangeRate: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/exchangeRate',
      tags: ['Exchange Rate'],
      summary: 'Get Exchange Rate List',
      description: 'Get Exchange Rate List',
      successDescription: 'Successful updated',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(MultiExchangeRateListVOSchema),
  postV1WorkgroupsWorkgroupIdExchangeRate: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/exchangeRate',
      tags: ['Exchange Rate'],
      summary: 'Create Exchange Rates',
      description: 'Create Exchange Rates',
      successDescription: 'Successful updated',
    })
    .input(
      z.object({
        workgroup_id: z.string(),
        exchange_rates: z
          .array(MultiExchangeRatePersisitVOSchema)
          .meta({ description: '' })
          .exactOptional(),
      }),
    )
    .output(HTTPStatusSchema),
  getV1WorkgroupsWorkgroupIdMyTimeCards: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/myTimeCards',
      tags: ['Time Card'],
      summary: 'List my time cards',
      description: 'List my time cards',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(TimeCardListVOSchema),
  getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/myTimeCards/{timeCard_id}',
      tags: ['Time Card'],
      summary: 'Get a specific my time cards',
      description: 'Get a specific my time cards',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), timeCard_id: z.string() }))
    .output(TimeCardDetailVOSchema),
  getV1WorkgroupsWorkgroupIdProductTypes: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/productTypes',
      tags: ['Spec'],
      summary: 'Get product type of workgroup level',
      description: 'Get product type of workgroup level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(WorkgroupAttributeListVOSchema),
  getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/productTypesOfSpecTypes',
      tags: ['Spec'],
      summary: 'Get product type of spec level by workgroupId',
      description: 'Get product type of spec level by workgroupId',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(WorkgroupAttributeListVOSchema),
  postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/productTypesOfSpecTypes',
      tags: ['Spec'],
      summary: 'Register product types for spec types',
      description: 'Register product types for spec types',
      successDescription: 'Successful created',
    })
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
    .output(WgSpecPrdTypeRegPersistVOSchema),
  postV1WorkgroupsWorkgroupIdProfileImage: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/profileImage',
      tags: ['My Info'],
      summary: 'Upload Profile Image.  A multipart/form-data request with a name "file"',
      description: 'Upload Profile Image.  A multipart/form-data request with a name "file"',
      successDescription: 'Successful',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(ProfileImageVOSchema),
  getV1WorkgroupsWorkgroupIdProjectCategory: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projectCategory',
      tags: ['Project Category'],
      summary: 'List the project categories',
      description: 'List the project categories',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(ProjectCategoryListVOSchema),
  getV1WorkgroupsWorkgroupIdProjectHomeUserFields: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projectHomeUserFields',
      tags: ['User Fields'],
      summary: 'List projec home user fields',
      description: 'List projec home user fields',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(ProjectHomeUserFieldsListVOSchema),
  getV1WorkgroupsWorkgroupIdProjectStatus: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projectStatus',
      tags: ['Project Status'],
      summary: 'List the project status',
      description: 'List the project status',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(ProjectStatusListVOSchema),
  getV1WorkgroupsWorkgroupIdProjects: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects',
      tags: ['Project'],
      summary: 'List the projects',
      description: 'List the projects',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(ProjectListVOSchema),
  postV1WorkgroupsWorkgroupIdProjects: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/projects',
      tags: ['Project'],
      summary: 'Create a Project',
      description: 'Create a Project',
      successDescription: 'Successful created',
    })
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
    .output(ProjectVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}',
      tags: ['Project'],
      summary: 'Get a specific Project',
      description: 'Get a specific Project',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(ProjectExpandVOSchema),
  putV1WorkgroupsWorkgroupIdProjectsProjectId: oc
    .route({
      method: 'PUT',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}',
      tags: ['Project'],
      summary: 'Update a specific Project',
      description: 'Update a specific Project',
      successDescription: 'Successful update',
    })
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
    .output(HTTPStatusVOSchema),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectId: oc
    .route({
      method: 'DELETE',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}',
      tags: ['Project'],
      summary: 'Archieve a specific Project',
      description: 'Archieve a specific Project',
      successDescription: 'Successful archive',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(HTTPStatusVOSchema),
  patchV1WorkgroupsWorkgroupIdProjectsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}',
      tags: ['Project'],
      summary: 'Patch a specific Project',
      description: 'Patch a specific Project',
      successDescription: 'Successful patch',
    })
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
    .output(HTTPStatusVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders',
      tags: ['Order'],
      summary: 'List the buy orders',
      description: 'List the buy orders',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(OrderListVOSchema),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders',
      tags: ['Order'],
      summary: 'Create a quick buy order',
      description: 'Create a quick buy order',
      successDescription: 'Successful created',
    })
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
    .output(OrderPOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders/{order_id}',
      tags: ['Order'],
      summary: 'Get a specific buy order',
      description: 'Get a specific buy order',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }))
    .output(OrderDetailVOSchema),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId: oc
    .route({
      method: 'PUT',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders/{order_id}',
      tags: ['Order'],
      summary: 'Update a specific buy order',
      description: 'Update a specific buy order',
      successDescription: 'Successful updated',
    })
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
    .output(OrderVOSchema),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdChildren: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/children',
      tags: ['Project'],
      summary: 'Attach children projects to specific Project',
      description: 'Attach children projects to specific Project',
      successDescription: 'Successful update',
    })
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
    .output(HTTPStatusVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates',
      tags: ['Estimate'],
      summary: 'List the Estimates',
      description: 'List the Estimates',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(EstimateListExpandVOSchema),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates',
      tags: ['Estimate'],
      summary: 'Create a Estimate',
      description: 'Create a Estimate',
      successDescription: 'Successful create',
    })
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
    .output(EstimatePOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates/{estimate_id}',
      tags: ['Estimate'],
      summary: 'Get a specific estimate of project',
      description: 'Get a specific estimate of project',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), estimate_id: z.string() }))
    .output(EstimateExpandVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/orders/{order_id}',
      tags: ['Invoice'],
      summary: 'List invoices by a specific order',
      description: 'List invoices by a specific order',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }))
    .output(InvoiceDetailListExpandVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/{invoice_id}',
      tags: ['Invoice'],
      summary: 'List a specific invoice of project Level',
      description: 'List a specific invoice of project Level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), invoice_id: z.string() }))
    .output(InvoiceExpandVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/{invoice_id}/files',
      tags: ['Invoice'],
      summary: 'List files of invoice Level',
      description: 'List files of invoice Level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), invoice_id: z.string() }))
    .output(FileListResponseVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/memberroles/{user_id}',
      tags: ['Team Member Role'],
      summary: 'List all the role options for the user',
      description: 'List all the role options for the user',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), user_id: z.string() }))
    .output(RoleListVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/orders/{order_id}',
      tags: ['Order'],
      summary: 'Get a specific buy/sell order',
      description: 'Get a specific buy/sell order',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }))
    .output(OrderDetailWithIndicatorVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/quotes',
      tags: ['Quote'],
      summary: 'List the quotes',
      description: 'List the quotes',
      successDescription: 'Successful retrieval',
    })
    .input(
      z.object({
        workgroup_id: z.string(),
        project_id: z.string(),
        'quote_state_id, use filters={"quote_state_id":111111}': z.string().exactOptional(),
      }),
    )
    .output(QuoteListVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/quotes/{quote_id}',
      tags: ['Quote'],
      summary: 'Get a specific quote of project',
      description: 'Get a specific quote of project',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), quote_id: z.string() }))
    .output(QuoteExpandVOSchema),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId: oc
    .route({
      method: 'PUT',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/quotes/{quote_id}',
      tags: ['Quote'],
      summary: 'Accept / Reject a Quote',
      description: 'Accept / Reject a Quote',
      successDescription: 'Successful updated',
    })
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
    .output(HTTPStatusVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes',
      tags: ['RFE'],
      summary: 'List the RFES',
      description: 'List the RFES',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(RfeListVOSchema),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdRfes: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes',
      tags: ['RFE'],
      summary: 'Create a RFE',
      description: 'Create a RFE',
      successDescription: 'Successful update',
    })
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
    .output(RfqVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes/{rfe_id}',
      tags: ['RFE'],
      summary: 'Get a specific Rfe',
      description: 'Get a specific Rfe',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), rfe_id: z.string() }))
    .output(RfeExpandVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfqs',
      tags: ['Rfq'],
      summary: 'List the rfqs',
      description: 'List the rfqs',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(RfqListVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfqs/{rfq_id}',
      tags: ['Rfq'],
      summary: 'Get a specific Rfq',
      description: 'Get a specific Rfq',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), rfq_id: z.string() }))
    .output(RfqExpandVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders',
      tags: ['Order'],
      summary: 'List the sell orders',
      description: 'List the sell orders',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(OrderListVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders/{order_id}',
      tags: ['Order'],
      summary: 'Get a specific sell order',
      description: 'Get a specific sell order',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }))
    .output(OrderDetailVOSchema),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId: oc
    .route({
      method: 'PUT',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders/{order_id}',
      tags: ['Order'],
      summary: 'Update / Accept or Reject a specific sell order',
      description: 'Update / Accept or Reject a specific sell order',
      successDescription: 'Successful updated',
    })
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
    .output(OrderVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments',
      tags: ['Shipment'],
      summary: 'List shipments of project',
      description: 'List shipments of project',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(ShipmentListVOSchema),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdShipments: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments',
      tags: ['Shipment'],
      summary: 'Create a shipment',
      description: 'Create a shipment',
      successDescription: 'Successful created',
    })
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
    .output(ShipmentLocationsPOSTResultVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments/{shipment_id}',
      tags: ['Shipment'],
      summary: 'Get a specific shipment.',
      description: 'Get a specific shipment.',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), shipment_id: z.string() }))
    .output(ShipmentExpandVOSchema),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationId: oc
    .route({
      method: 'PUT',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments/{shipment_id}/locations/{location_id}',
      tags: ['Shipment'],
      summary: 'Update a specific shipment location',
      description: 'Update a specific shipment location',
      successDescription: 'Update successfully',
    })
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
    .output(HTTPStatusVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs',
      tags: ['Spec'],
      summary: 'List specs of project Level',
      description: 'List specs of project Level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(SpecListVOSchema),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs',
      tags: ['Spec'],
      summary: 'Create a Spec',
      description: 'Create a Spec',
      successDescription: 'Successful created',
    })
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
    .output(SpecVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
      tags: ['Spec'],
      summary: 'List a specific spec of project Level',
      description: 'List a specific spec of project Level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }))
    .output(SpecListVOSchema),
  putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId: oc
    .route({
      method: 'PUT',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs/{spec_id}',
      tags: ['Spec'],
      summary: 'Update a specific Spec',
      description: 'Update a specific Spec',
      successDescription: 'Successful updated',
    })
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
    .output(SpecHTTPStatusVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks',
      tags: ['Task'],
      summary: 'Get task list of project level',
      description: 'Get task list of project level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(TaskListVOSchema),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTasks: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks',
      tags: ['Task'],
      summary: 'Create a new task',
      description: 'Create a new task',
      successDescription: 'Successful created',
    })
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
    .output(TaskCreatedVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks/{task_id}',
      tags: ['Task'],
      summary: 'Get a sepcific task of project level',
      description: 'Get a sepcific task of project level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string(), task_id: z.string() }))
    .output(TaskExpandVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/teamMembersOfClientProject',
      tags: ['Team Member'],
      summary: 'List team member of client project side.',
      description: 'List team member of client project side.',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(TeamMemberListVOSchema),
  getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers',
      tags: ['Team Member'],
      summary: 'List team member of project.',
      description: 'List team member of project.',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), project_id: z.string() }))
    .output(TeamMemberListVOSchema),
  postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers: oc
    .route({
      method: 'POST',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers',
      tags: ['Team Member'],
      summary: 'Deprecated, please use 1.1 Version',
      description: 'Deprecated, please use 1.1 Version',
      successDescription: 'Successful retrieval',
    })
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
    .output(TeamMemberBaseInfVOSchema),
  deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberId: oc
    .route({
      method: 'DELETE',
      path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers/{teammember_id}',
      tags: ['Team Member'],
      summary: 'Delete a team member for the specific project.',
      description: 'Delete a team member for the specific project.',
      successDescription: 'Successful retrieval',
    })
    .input(
      z.object({ workgroup_id: z.string(), project_id: z.string(), teammember_id: z.string() }),
    )
    .output(TeamMemberBaseInfVOSchema),
  getV1WorkgroupsWorkgroupIdQuoteStates: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/quoteStates',
      tags: ['Quote'],
      summary: 'List the quote states',
      description: 'List the quote states',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(ObjectStateListVOSchema),
  getV1WorkgroupsWorkgroupIdQuotes: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/quotes',
      tags: ['Quote'],
      summary: 'List the quotes of workgroup level',
      description: 'List the quotes of workgroup level',
      successDescription: 'Successful retrieval',
    })
    .input(
      z.object({
        workgroup_id: z.string(),
        'quote_state_id, use filters={"quote_state_id":111111}': z.string().exactOptional(),
      }),
    )
    .output(QuoteOfWgLevelSimpleVOSchema),
  getV1WorkgroupsWorkgroupIdReceivedTimeCards: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/receivedTimeCards',
      tags: ['Time Card'],
      summary: 'List received time cards',
      description: 'List received time cards',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(TimeCardListVOSchema),
  getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/receivedTimeCards/{timeCard_id}',
      tags: ['Time Card'],
      summary: 'List a specific received time cards',
      description: 'List a specific received time cards',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), timeCard_id: z.string() }))
    .output(TimeCardReceivedDetailVOSchema),
  getV1WorkgroupsWorkgroupIdSellOrders: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/sellOrders',
      tags: ['Order'],
      summary: 'List the sell orders of workgrop',
      description: 'List the sell orders of workgrop',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(OrderWorkgroupLevelListVOSchema),
  getV1WorkgroupsWorkgroupIdSellOrdersOrderId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/sellOrders/{order_id}',
      tags: ['Order'],
      summary: 'Get a specific sell order',
      description: 'Get a specific sell order',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), order_id: z.string() }))
    .output(OrderExpandWorkgroupLevelVOSchema),
  getV1WorkgroupsWorkgroupIdSpecTemplates: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/specTemplates',
      tags: ['Spec Template'],
      summary: 'List Spec Templates of Workgroup Level ',
      description: 'List Spec Templates of Workgroup Level ',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(SpecTemplateListVOSchema),
  getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/specTemplates/{spec_template_id}',
      tags: ['Spec Template'],
      summary: 'Get a specific Spec Template',
      description: 'Get a specific Spec Template',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), spec_template_id: z.string() }))
    .output(SpecTemplateExpandVOSchema),
  getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/specTypes/{spec_type_id}/specTypeFields',
      tags: ['Spec'],
      summary: 'Get Spec Type Fields',
      description: 'Get Spec Type Fields',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), spec_type_id: z.string() }))
    .output(PropertyParamListVOSchema),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroups: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/supplierWorkgroups',
      tags: ['Workgroup'],
      summary: 'List supplier workgroups',
      description: 'List supplier workgroups',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(SupplierWorkgroupListVOSchema),
  getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/supplierWorkgroups/{bu_supplier_workgroup_id}',
      tags: ['Workgroup'],
      summary: 'Get the specific supplier of My Group',
      description: 'Get the specific supplier of My Group',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), bu_supplier_workgroup_id: z.string() }))
    .output(SupplierWorkgroupExpandVOSchema),
  getV1WorkgroupsWorkgroupIdTaskTypes: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/taskTypes',
      tags: ['Task'],
      summary: 'Get task types of workgroup level',
      description: 'Get task types of workgroup level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskTypeListVOSchema),
  getV1WorkgroupsWorkgroupIdTasks: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/tasks',
      tags: ['Task'],
      summary: 'Get task list of workgroup level',
      description: 'Get task list of workgroup level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(TaskWorkgroupLevelListVOSchema),
  getV1WorkgroupsWorkgroupIdTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/tasks/{task_id}',
      tags: ['Task'],
      summary: 'Get a sepcific task of workgroup level',
      description: 'Get a sepcific task of workgroup level',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), task_id: z.string() }))
    .output(TaskExpandWorkgroupLevelVOSchema),
  getV1WorkgroupsWorkgroupIdTeamTemplates: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/teamTemplates',
      tags: ['My Info'],
      summary: "List current user's team templates info ",
      description: "List current user's team templates info ",
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(TeamTemplateListVOSchema),
  getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/teamTemplates/{team_template_id}',
      tags: ['My Info'],
      summary: "Get current user's team template detal info ",
      description: "Get current user's team template detal info ",
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), team_template_id: z.string() }))
    .output(TeamTemplateExpandVOSchema),
  getV1WorkgroupsWorkgroupIdWorkgroupMembers: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/workgroupMembers',
      tags: ['Workgroup Members'],
      summary: 'List the workgroup members',
      description: 'List the workgroup members',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string() }))
    .output(WorkgroupMembersListVOSchema),
  getV1WorkgroupsWorkgroupIdWorkgroupMembersUserId: oc
    .route({
      method: 'GET',
      path: '/v1/workgroups/{workgroup_id}/workgroupMembers/{user_id}',
      tags: ['Workgroup Members'],
      summary: 'Workgroup Member Info',
      description: 'Workgroup Member Info',
      successDescription: 'Successful retrieval',
    })
    .input(z.object({ workgroup_id: z.string(), user_id: z.string() }))
    .output(UserDetailsExpandVOSchema),
}
