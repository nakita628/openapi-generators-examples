import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), file_id: type('string') }),
    )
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), spec_id: type('string') }),
    )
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        spec_id: type('string'),
        'first_level_custom_fields?': V1x1ProperyPOSchema,
        'header_custom_fields?': V1x1ProperyPOSchema,
        'product_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_1?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_2?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_3?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_4?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_5?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'second_level_custom_fields?': type(V1x1ProperyPOSchema).array().describe(''),
        'sku?': type('string').describe(''),
        'spec_name?': type('string').describe(''),
        'spec_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'versions?': type(SpecVersionPersistVOSchema).array().describe(''),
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'role_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'team_template_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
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
    .input(type({ workgroup_id: type('string'), spec_type_id: type('string') }))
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
      type({
        'workgroup_name?': type('string'),
        'workgroup_types?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), order_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), client_workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), client_workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), client_workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), client_workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), user_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        'address_line1?': type('string').describe(''),
        'address_line2?': type('string').describe(''),
        'address_line3?': type('string').describe(''),
        'city?': type('string').describe(''),
        'country?': type('string').describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'decimal_places?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'postal?': type('string').describe(''),
        'state?': type('string').describe(''),
        'workgroup_name?': type('string').describe(''),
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
    .input(type({ workgroup_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        'exchange_rates?': type(MultiExchangeRatePersisitVOSchema).array().describe(''),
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), timeCard_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        'enableDifferentiatePrdTypePreference?': type('boolean').describe(''),
        'spec_prdType_list?': type(SpecTypePersistVOSchema).array().describe(''),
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        'client_account?': type('string').describe(''),
        'client_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'client_workgroup_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'deactivation_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'is_active?': type('boolean').describe(''),
        'is_hot?': type('boolean').describe(''),
        'is_paper_direct?': type('boolean').describe(''),
        'project_category_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'project_description?': type('string').describe(''),
        'project_name?': type('string').describe(''),
        'project_number?': type('string').describe(''),
        'project_owner_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        project_status_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'client_account?': type('string').describe(''),
        'client_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'client_workgroup_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'deactivation_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'is_active?': type('boolean').describe(''),
        'is_hot?': type('boolean').describe(''),
        'is_paper_direct?': type('boolean').describe(''),
        'project_category_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'project_description?': type('string').describe(''),
        'project_name?': type('string').describe(''),
        'project_number?': type('string').describe(''),
        'project_owner_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        project_status_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'client_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'client_workgroup_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'deactivation_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'is_active?': type('boolean').describe(''),
        'is_hot?': type('boolean').describe(''),
        'project_category_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'project_description?': type('string').describe(''),
        'project_name?': type('string').describe(''),
        'project_number?': type('string').describe(''),
        'project_status_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'buyer_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'invoice_or_billing_recipient?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'order_completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'order_items?': type(OrderItemPersistVOSchema).array().describe(''),
        'other_selection_reason?': type('string').describe(''),
        'payment_method_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'payment_reference_no?': type('string').describe(''),
        'sellOrder?': type('boolean').describe(''),
        'shipping?': BigDecimalSchema,
        'supplier_reference?': type('string').describe(''),
        'supplier_selection_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'supplier_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'tax?': type('string').describe(''),
        'title?': type('string').describe(''),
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), order_id: type('string') }),
    )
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        order_id: type('string'),
        'action?': type('string').describe('accept or reject'),
        'budget_type_field_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'order_completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'other_selection_reason?': type('string').describe(''),
        'overs_percent?': BigDecimalSchema,
        'payment_method_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'payment_reference_no?': type('string').describe(''),
        'reject_reason?': type('string').describe(''),
        'supplier_selection_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'unders_percent?': BigDecimalSchema,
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'childProjectIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(''),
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'comments?': type('string').describe(''),
        'description?': type('string').describe(''),
        'estimate_items?': type(EstimateItemPOSchema).array().describe(''),
        'estimate_title?': type('string').describe(''),
        'expiration_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'owner_reference?': type('string').describe(''),
        'rfe_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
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
    .input(
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        estimate_id: type('string'),
      }),
    )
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), order_id: type('string') }),
    )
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
    .input(
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        invoice_id: type('string'),
      }),
    )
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
    .input(
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        invoice_id: type('string'),
      }),
    )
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), user_id: type('string') }),
    )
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), order_id: type('string') }),
    )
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'quote_state_id, use filters={"quote_state_id":111111}?': type('string'),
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), quote_id: type('string') }),
    )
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        quote_id: type('string'),
        'action?': type('string').describe(''),
        'po_number?': type('string').describe(''),
        'state_change_comments?': type('string').describe(''),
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'description?': type('string').describe(''),
        'details?': type('string').describe(''),
        'estimate_due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'proposed_order_completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'rfe_number?': type('string').describe(''),
        'rfe_title?': type('string').describe(''),
        'specs?': type(RfeSpecPOSchema).array().describe(''),
        'supplier_user_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(''),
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), rfe_id: type('string') }),
    )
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), rfq_id: type('string') }),
    )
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), order_id: type('string') }),
    )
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        order_id: type('string'),
        'action?': type('string').describe('accept or reject'),
        'budget_type_field_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'order_completion_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'other_selection_reason?': type('string').describe(''),
        'overs_percent?': BigDecimalSchema,
        'payment_method_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'payment_reference_no?': type('string').describe(''),
        'reject_reason?': type('string').describe(''),
        'supplier_selection_reason_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'unders_percent?': BigDecimalSchema,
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'address_line1?': type('string').describe(''),
        'address_line2?': type('string').describe(''),
        'address_line3?': type('string').describe(''),
        'batch_label?': type('string').describe(''),
        'city?': type('string').describe(''),
        'company_name?': type('string').describe(''),
        'country_iso_code?': type('string').describe(''),
        'delivery_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'description_or_title?': type('string').describe(''),
        'email?': type('string').describe(''),
        'first_name?': type('string').describe(''),
        'inner_carton_label?': type('string').describe(''),
        'last_name?': type('string').describe(''),
        'middle_name?': type('string').describe(''),
        'outer_carton_label?': type('string').describe(''),
        'pallet_lablel?': type('string').describe(''),
        'poof_type?': type('string').describe(''),
        'postal_code?': type('string').describe(''),
        'request_type?': type('string').describe(''),
        'requested_quantity?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'shipment_custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'shipment_request_custom_fields?': type(CustomFieldPersistVOSchema).array().describe(''),
        'shipping_carrier?': type('string').describe(''),
        'shipping_instruction?': type('string').describe(''),
        'shpping_method?': type('string').describe(''),
        'spec_ids?': type('string').describe(''),
        'state?': type('string').describe(''),
        'work_phone_number?': type('string').describe(''),
        'workgroup_name?': type('string').describe(''),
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
    .input(
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        shipment_id: type('string'),
      }),
    )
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        shipment_id: type('string'),
        location_id: type('string'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'qty_received?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'qty_requested?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'qty_shipped?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'received_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'shipped_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'shipping_cost?': BigDecimalSchema,
        'type?': type('string').describe(''),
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'jsonBody?': type('boolean').describe(''),
        'product_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_1?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_2?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_3?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_4?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_5?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'sku?': type('string').describe(''),
        'spec_name?': type('string').describe(''),
        'spec_template_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'spec_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'versions?': type(SpecVersionPersistVOSchema).array().describe(''),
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), spec_id: type('string') }),
    )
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        spec_id: type('string'),
        'inks_and_paper?': type(PropertyPersistVOSchema).array().describe(''),
        'product_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_1?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_2?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_3?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_4?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'quantity_5?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'sku?': type('string').describe(''),
        'spec_name?': type('string').describe(''),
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        'actual_duration?': type('number').describe(''),
        'actual_duration_hour?': type('number').describe(''),
        'actual_end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'actual_start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'assign_to_user_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'comments?': type('string').describe(''),
        'contributors?': type('string').describe(''),
        'custom_status_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'description?': type('string').describe(''),
        'name?': type('string').describe(''),
        'percentage_complete?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'revised_duration?': type('number').describe(''),
        'revised_duration_hour?': type('number').describe(''),
        'revised_end_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'revised_start_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(''),
        'status_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'task_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        'task_type_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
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
    .input(
      type({ workgroup_id: type('string'), project_id: type('string'), task_id: type('string') }),
    )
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), project_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        role_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
        user_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(''),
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
      type({
        workgroup_id: type('string'),
        project_id: type('string'),
        teammember_id: type('string'),
      }),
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
    .input(type({ workgroup_id: type('string') }))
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
      type({
        workgroup_id: type('string'),
        'quote_state_id, use filters={"quote_state_id":111111}?': type('string'),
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), timeCard_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), order_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), spec_template_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), spec_type_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), bu_supplier_workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), task_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), team_template_id: type('string') }))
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
    .input(type({ workgroup_id: type('string') }))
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
    .input(type({ workgroup_id: type('string'), user_id: type('string') }))
    .output(UserDetailsExpandVOSchema),
}
