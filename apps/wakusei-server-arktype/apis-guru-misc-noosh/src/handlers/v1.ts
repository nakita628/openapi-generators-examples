import { os } from '@orpc/server'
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

export const getV1Countries = os
  .route({
    method: 'GET',
    path: '/v1/countries',
    tags: ['Country'],
    summary: 'List all countries',
    description: 'List all countries',
    successDescription: 'Successful retrieval',
  })
  .output(CountryListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Workgroups = os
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
  .output(WorkgroupListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdAutomaticInvitations = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/automaticInvitations',
    tags: ['My Info'],
    summary: "List current user's automatic invitations info ",
    description: "List current user's automatic invitations info ",
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(AutomaticInvitationsListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdBillingRecipients = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/billingRecipients',
    tags: ['Contact'],
    summary: 'List Billing Recipients',
    description: 'List Billing Recipients',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(ContactsListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdBuyOrders = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/buyOrders',
    tags: ['Order'],
    summary: 'List the buy orders of workgroup',
    description: 'List the buy orders of workgroup',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(OrderWorkgroupLevelListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdBuyOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/buyOrders/{order_id}',
    tags: ['Order'],
    summary: 'Get a specific buy order of workgroup',
    description: 'Get a specific buy order of workgroup',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), order_id: type('string') }))
  .output(OrderExpandWorkgroupLevelVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdClientWorkgroups = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/clientWorkgroups',
    tags: ['Workgroup'],
    summary: 'List client workgroups',
    description: 'List client workgroups',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(ClientWorkgroupListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}',
    tags: ['Workgroup'],
    summary: 'Get a specific client workgroups',
    description: 'Get a specific client workgroups',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), client_workgroup_id: type('string') }))
  .output(ClientWorkgroupExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategory = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectCategory',
    tags: ['Project Category'],
    summary: 'List the project categories of client side',
    description: 'List the project categories of client side',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), client_workgroup_id: type('string') }))
  .output(ProjectCategoryListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFields = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectHomeUserFields',
    tags: ['User Fields'],
    summary: 'List projec home user fields of client workgroup',
    description: 'List projec home user fields of client workgroup',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), client_workgroup_id: type('string') }))
  .output(ProjectHomeUserFieldsListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatus = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/clientWorkgroups/{client_workgroup_id}/projectStatus',
    tags: ['Project Status'],
    summary: 'List the project status of client',
    description: 'List the project status of client',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), client_workgroup_id: type('string') }))
  .output(ProjectStatusListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdContacts = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/contacts',
    tags: ['Contact'],
    summary: 'List the contacts',
    description: 'List the contacts',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(ContactsListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdContactsUserId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/contacts/{user_id}',
    tags: ['Contact'],
    summary: 'Contact Info',
    description: 'Contact Info',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), user_id: type('string') }))
  .output(UserDetailsExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdCustomTaskStatus = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/customTaskStatus',
    tags: ['Task'],
    summary: 'Get custom task status of workgroup level',
    description: 'Get custom task status of workgroup level',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(WgTaskStatusListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdCustomTaskTypes = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/customTaskTypes',
    tags: ['Task'],
    summary: 'Get custom task types of workgroup level',
    description: 'Get custom task types of workgroup level',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(TaskTypeListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdDeactivationReasons = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/deactivationReasons',
    tags: ['Deactivation Reason'],
    summary: 'List all deactivation reasons',
    description: 'List all deactivation reasons',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(DeactivationReasonListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdDefaultTaskPriority = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/defaultTaskPriority',
    tags: ['Task'],
    summary: 'Get default task priority list',
    description: 'Get default task priority list',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(TaskPriorityListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdDefaultTaskStatus = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/defaultTaskStatus',
    tags: ['Task'],
    summary: 'Get default task status list',
    description: 'Get default task status list',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(TaskStatusListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdDetail = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/detail',
    tags: ['Workgroup'],
    summary: 'Detail workgroup info',
    description: 'Detail workgroup info',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(WorkgroupExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkgroupsWorkgroupIdDetail = os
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
  .output(WorkgroupHTTPStatusVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdExchangeRate = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/exchangeRate',
    tags: ['Exchange Rate'],
    summary: 'Get Exchange Rate List',
    description: 'Get Exchange Rate List',
    successDescription: 'Successful updated',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(MultiExchangeRateListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdExchangeRate = os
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
  .output(HTTPStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdMyTimeCards = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/myTimeCards',
    tags: ['Time Card'],
    summary: 'List my time cards',
    description: 'List my time cards',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(TimeCardListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/myTimeCards/{timeCard_id}',
    tags: ['Time Card'],
    summary: 'Get a specific my time cards',
    description: 'Get a specific my time cards',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), timeCard_id: type('string') }))
  .output(TimeCardDetailVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProductTypes = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/productTypes',
    tags: ['Spec'],
    summary: 'Get product type of workgroup level',
    description: 'Get product type of workgroup level',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(WorkgroupAttributeListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/productTypesOfSpecTypes',
    tags: ['Spec'],
    summary: 'Get product type of spec level by workgroupId',
    description: 'Get product type of spec level by workgroupId',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(WorkgroupAttributeListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypes = os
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
  .output(WgSpecPrdTypeRegPersistVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProfileImage = os
  .route({
    method: 'POST',
    path: '/v1/workgroups/{workgroup_id}/profileImage',
    tags: ['My Info'],
    summary: 'Upload Profile Image.  A multipart/form-data request with a name "file"',
    description: 'Upload Profile Image.  A multipart/form-data request with a name "file"',
    successDescription: 'Successful',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(ProfileImageVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectCategory = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projectCategory',
    tags: ['Project Category'],
    summary: 'List the project categories',
    description: 'List the project categories',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(ProjectCategoryListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectHomeUserFields = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projectHomeUserFields',
    tags: ['User Fields'],
    summary: 'List projec home user fields',
    description: 'List projec home user fields',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(ProjectHomeUserFieldsListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectStatus = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projectStatus',
    tags: ['Project Status'],
    summary: 'List the project status',
    description: 'List the project status',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(ProjectStatusListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjects = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects',
    tags: ['Project'],
    summary: 'List the projects',
    description: 'List the projects',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(ProjectListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProjects = os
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
  .output(ProjectVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}',
    tags: ['Project'],
    summary: 'Get a specific Project',
    description: 'Get a specific Project',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(ProjectExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkgroupsWorkgroupIdProjectsProjectId = os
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
  .output(HTTPStatusVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WorkgroupsWorkgroupIdProjectsProjectId = os
  .route({
    method: 'DELETE',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}',
    tags: ['Project'],
    summary: 'Archieve a specific Project',
    description: 'Archieve a specific Project',
    successDescription: 'Successful archive',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(HTTPStatusVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1WorkgroupsWorkgroupIdProjectsProjectId = os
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
  .output(HTTPStatusVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/buyOrders',
    tags: ['Order'],
    summary: 'List the buy orders',
    description: 'List the buy orders',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(OrderListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrders = os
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
  .output(OrderPOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId = os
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
  .output(OrderDetailVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderId = os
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
  .output(OrderVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdChildren = os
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
  .output(HTTPStatusVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates',
    tags: ['Estimate'],
    summary: 'List the Estimates',
    description: 'List the Estimates',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(EstimateListExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimates = os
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
  .output(EstimatePOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/estimates/{estimate_id}',
    tags: ['Estimate'],
    summary: 'Get a specific estimate of project',
    description: 'Get a specific estimate of project',
    successDescription: 'Successful retrieval',
  })
  .input(
    type({ workgroup_id: type('string'), project_id: type('string'), estimate_id: type('string') }),
  )
  .output(EstimateExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderId = os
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
  .output(InvoiceDetailListExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/{invoice_id}',
    tags: ['Invoice'],
    summary: 'List a specific invoice of project Level',
    description: 'List a specific invoice of project Level',
    successDescription: 'Successful retrieval',
  })
  .input(
    type({ workgroup_id: type('string'), project_id: type('string'), invoice_id: type('string') }),
  )
  .output(InvoiceExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFiles = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/invoices/{invoice_id}/files',
    tags: ['Invoice'],
    summary: 'List files of invoice Level',
    description: 'List files of invoice Level',
    successDescription: 'Successful retrieval',
  })
  .input(
    type({ workgroup_id: type('string'), project_id: type('string'), invoice_id: type('string') }),
  )
  .output(FileListResponseVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserId = os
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
  .output(RoleListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderId = os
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
  .output(OrderDetailWithIndicatorVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotes = os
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
  .output(QuoteListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId = os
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
  .output(QuoteExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteId = os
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
  .output(HTTPStatusVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfes = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes',
    tags: ['RFE'],
    summary: 'List the RFES',
    description: 'List the RFES',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(RfeListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdRfes = os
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
  .output(RfqVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfes/{rfe_id}',
    tags: ['RFE'],
    summary: 'Get a specific Rfe',
    description: 'Get a specific Rfe',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string'), rfe_id: type('string') }))
  .output(RfeExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqs = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfqs',
    tags: ['Rfq'],
    summary: 'List the rfqs',
    description: 'List the rfqs',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(RfqListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/rfqs/{rfq_id}',
    tags: ['Rfq'],
    summary: 'Get a specific Rfq',
    description: 'Get a specific Rfq',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string'), rfq_id: type('string') }))
  .output(RfqExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrders = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/sellOrders',
    tags: ['Order'],
    summary: 'List the sell orders',
    description: 'List the sell orders',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(OrderListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId = os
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
  .output(OrderDetailVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderId = os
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
  .output(OrderVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdShipments = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments',
    tags: ['Shipment'],
    summary: 'List shipments of project',
    description: 'List shipments of project',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(ShipmentListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdShipments = os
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
  .output(ShipmentLocationsPOSTResultVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/shipments/{shipment_id}',
    tags: ['Shipment'],
    summary: 'Get a specific shipment.',
    description: 'Get a specific shipment.',
    successDescription: 'Successful retrieval',
  })
  .input(
    type({ workgroup_id: type('string'), project_id: type('string'), shipment_id: type('string') }),
  )
  .output(ShipmentExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationId = os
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
  .output(HTTPStatusVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/specs',
    tags: ['Spec'],
    summary: 'List specs of project Level',
    description: 'List specs of project Level',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(SpecListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecs = os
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
  .output(SpecVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId = os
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
  .output(SpecListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecId = os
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
  .output(SpecHTTPStatusVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTasks = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/tasks',
    tags: ['Task'],
    summary: 'Get task list of project level',
    description: 'Get task list of project level',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(TaskListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdTasks = os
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
  .output(TaskCreatedVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskId = os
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
  .output(TaskExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProject = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/teamMembersOfClientProject',
    tags: ['Team Member'],
    summary: 'List team member of client project side.',
    description: 'List team member of client project side.',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(TeamMemberListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/projects/{project_id}/teammembers',
    tags: ['Team Member'],
    summary: 'List team member of project.',
    description: 'List team member of project.',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), project_id: type('string') }))
  .output(TeamMemberListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembers = os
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
  .output(TeamMemberBaseInfVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberId = os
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
  .output(TeamMemberBaseInfVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdQuoteStates = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/quoteStates',
    tags: ['Quote'],
    summary: 'List the quote states',
    description: 'List the quote states',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(ObjectStateListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdQuotes = os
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
  .output(QuoteOfWgLevelSimpleVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdReceivedTimeCards = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/receivedTimeCards',
    tags: ['Time Card'],
    summary: 'List received time cards',
    description: 'List received time cards',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(TimeCardListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/receivedTimeCards/{timeCard_id}',
    tags: ['Time Card'],
    summary: 'List a specific received time cards',
    description: 'List a specific received time cards',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), timeCard_id: type('string') }))
  .output(TimeCardReceivedDetailVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdSellOrders = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/sellOrders',
    tags: ['Order'],
    summary: 'List the sell orders of workgrop',
    description: 'List the sell orders of workgrop',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(OrderWorkgroupLevelListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdSellOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/sellOrders/{order_id}',
    tags: ['Order'],
    summary: 'Get a specific sell order',
    description: 'Get a specific sell order',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), order_id: type('string') }))
  .output(OrderExpandWorkgroupLevelVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdSpecTemplates = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/specTemplates',
    tags: ['Spec Template'],
    summary: 'List Spec Templates of Workgroup Level ',
    description: 'List Spec Templates of Workgroup Level ',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(SpecTemplateListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/specTemplates/{spec_template_id}',
    tags: ['Spec Template'],
    summary: 'Get a specific Spec Template',
    description: 'Get a specific Spec Template',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), spec_template_id: type('string') }))
  .output(SpecTemplateExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFields = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/specTypes/{spec_type_id}/specTypeFields',
    tags: ['Spec'],
    summary: 'Get Spec Type Fields',
    description: 'Get Spec Type Fields',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), spec_type_id: type('string') }))
  .output(PropertyParamListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdSupplierWorkgroups = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/supplierWorkgroups',
    tags: ['Workgroup'],
    summary: 'List supplier workgroups',
    description: 'List supplier workgroups',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(SupplierWorkgroupListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/supplierWorkgroups/{bu_supplier_workgroup_id}',
    tags: ['Workgroup'],
    summary: 'Get the specific supplier of My Group',
    description: 'Get the specific supplier of My Group',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), bu_supplier_workgroup_id: type('string') }))
  .output(SupplierWorkgroupExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdTaskTypes = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/taskTypes',
    tags: ['Task'],
    summary: 'Get task types of workgroup level',
    description: 'Get task types of workgroup level',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(TaskTypeListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdTasks = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/tasks',
    tags: ['Task'],
    summary: 'Get task list of workgroup level',
    description: 'Get task list of workgroup level',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(TaskWorkgroupLevelListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdTasksTaskId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/tasks/{task_id}',
    tags: ['Task'],
    summary: 'Get a sepcific task of workgroup level',
    description: 'Get a sepcific task of workgroup level',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), task_id: type('string') }))
  .output(TaskExpandWorkgroupLevelVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdTeamTemplates = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/teamTemplates',
    tags: ['My Info'],
    summary: "List current user's team templates info ",
    description: "List current user's team templates info ",
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(TeamTemplateListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/teamTemplates/{team_template_id}',
    tags: ['My Info'],
    summary: "Get current user's team template detal info ",
    description: "Get current user's team template detal info ",
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), team_template_id: type('string') }))
  .output(TeamTemplateExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdWorkgroupMembers = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/workgroupMembers',
    tags: ['Workgroup Members'],
    summary: 'List the workgroup members',
    description: 'List the workgroup members',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string') }))
  .output(WorkgroupMembersListVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1WorkgroupsWorkgroupIdWorkgroupMembersUserId = os
  .route({
    method: 'GET',
    path: '/v1/workgroups/{workgroup_id}/workgroupMembers/{user_id}',
    tags: ['Workgroup Members'],
    summary: 'Workgroup Member Info',
    description: 'Workgroup Member Info',
    successDescription: 'Successful retrieval',
  })
  .input(type({ workgroup_id: type('string'), user_id: type('string') }))
  .output(UserDetailsExpandVOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
