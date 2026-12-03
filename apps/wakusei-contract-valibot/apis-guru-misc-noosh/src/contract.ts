import { oc } from '@orpc/contract'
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), file_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }))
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
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        spec_id: v.string(),
        first_level_custom_fields: v.optional(V1x1ProperyPOSchema),
        header_custom_fields: v.optional(V1x1ProperyPOSchema),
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
        second_level_custom_fields: v.optional(
          v.pipe(v.array(V1x1ProperyPOSchema), v.description('')),
        ),
        sku: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample sku'] })),
        ),
        spec_name: v.optional(
          v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample spec_name'] })),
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
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        role_id: v.optional(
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
        team_template_id: v.optional(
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
        user_id: v.optional(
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
    .input(v.object({ workgroup_id: v.string(), spec_type_id: v.string() }))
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
      v.object({
        workgroup_name: v.optional(v.string()),
        workgroup_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), order_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), client_workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), user_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
      v.object({
        workgroup_id: v.string(),
        exchange_rates: v.optional(
          v.pipe(v.array(MultiExchangeRatePersisitVOSchema), v.description('')),
        ),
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), timeCard_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
      v.object({
        workgroup_id: v.string(),
        enableDifferentiatePrdTypePreference: v.optional(
          v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        ),
        spec_prdType_list: v.optional(v.pipe(v.array(SpecTypePersistVOSchema), v.description(''))),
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), estimate_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), invoice_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), invoice_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), user_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }))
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
      v.object({
        workgroup_id: v.string(),
        project_id: v.string(),
        'quote_state_id, use filters={"quote_state_id":111111}': v.optional(v.string()),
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), quote_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), rfe_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), rfq_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), order_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), shipment_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), spec_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string(), task_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), project_id: v.string() }))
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
      v.object({ workgroup_id: v.string(), project_id: v.string(), teammember_id: v.string() }),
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
    .input(v.object({ workgroup_id: v.string() }))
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
      v.object({
        workgroup_id: v.string(),
        'quote_state_id, use filters={"quote_state_id":111111}': v.optional(v.string()),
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), timeCard_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), order_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), spec_template_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), spec_type_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), bu_supplier_workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), task_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), team_template_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string() }))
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
    .input(v.object({ workgroup_id: v.string(), user_id: v.string() }))
    .output(UserDetailsExpandVOSchema),
}
