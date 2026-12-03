import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountBillingMethodEnumSchema,
  AccountRoleStateEnumSchema,
  AccountStateEnumSchema,
  ActionEnumSchema,
  AssigneeProximityEnumSchema,
  AuthTokenSchema,
  BlankEnumSchema,
  CountryCodeEnumSchema,
  DateFormatEnumSchema,
  DistanceUnitsEnumSchema,
  EmailStateEnumSchema,
  EventEnumSchema,
  ExportModelEnumSchema,
  FeatureAddressAutosuggestProviderEnumSchema,
  ImportMappingLineSchema,
  InvoiceAccountSchema,
  InvoiceBillingMethodEnumSchema,
  InvoiceItemSchema,
  InvoiceStateEnumSchema,
  LanguageEnumSchema,
  LocationSchema,
  MethodEnumSchema,
  ModeEnumSchema,
  NestedAddressSchema,
  NestedContactSchema,
  NullEnumSchema,
  ObjectiveEnumSchema,
  OrderSerializerV2Schema,
  PushNotificationStateEnumSchema,
  RecipientEnumSchema,
  RecurrenceSchema,
  RegistrationAccountSchema,
  RegistrationUserSchema,
  RouteOptimizationSerializerV2StateEnumSchema,
  RouteSchema,
  SourceEnumSchema,
  StatusEnumSchema,
  TaskCategoryEnumSchema,
  TaskCommandStateEnumSchema,
  TaskCommandTaskDataSchema,
  TaskExpiryStateEnumSchema,
  TaskSerializerV2Schema,
  TaskStateEnumSchema,
  TasksBackgroundImportStateEnumSchema,
  TimeFormatEnumSchema,
  TimeLocationStateEnumSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
  ValueTypeEnumSchema,
  VehicleProfileEnumSchema,
  VersionEnumSchema,
  WebhookStateEnumSchema,
} from './components'

export const contract = {
  getAccountRoles: oc
    .route({ method: 'GET', path: '/account_roles/', tags: ['account_roles'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        activated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        activated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        activated_at__gt: v.optional(v.string()),
        activated_at__gt_or_isnull: v.optional(v.string()),
        activated_at__gte: v.optional(v.string()),
        activated_at__gte_or_isnull: v.optional(v.string()),
        activated_at__lt: v.optional(v.string()),
        activated_at__lt_or_isnull: v.optional(v.string()),
        activated_at__lte: v.optional(v.string()),
        activated_at__lte_or_isnull: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        deleted_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        deleted_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        deleted_at__gt: v.optional(v.string()),
        deleted_at__gt_or_isnull: v.optional(v.string()),
        deleted_at__gte: v.optional(v.string()),
        deleted_at__gte_or_isnull: v.optional(v.string()),
        deleted_at__lt: v.optional(v.string()),
        deleted_at__lt_or_isnull: v.optional(v.string()),
        deleted_at__lte: v.optional(v.string()),
        deleted_at__lte_or_isnull: v.optional(v.string()),
        display_name: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
        is_active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_integration: v.optional(v.string()),
        is_manager: v.optional(v.string()),
        is_worker: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        search: v.optional(v.string()),
        state: v.optional(v.picklist(['inactive', 'active', 'deleted'])),
        state__in: v.optional(v.string()),
        state__in_or_isnull: v.optional(v.string()),
        state__not_in: v.optional(v.string()),
        state__not_in_or_isnull: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    ),
  postAccountRoles: oc
    .route({ method: 'POST', path: '/account_roles/', tags: ['account_roles'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        account: v.pipe(v.string(), v.url()),
        activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        deleted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        display_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        email: v.pipe(v.pipe(v.string(), v.email()), v.metadata({ readOnly: true })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        is_integration: v.optional(v.boolean()),
        is_manager: v.optional(v.boolean()),
        is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        is_worker: v.optional(v.boolean()),
        last_time_location: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        show_unassigned: v.optional(v.boolean()),
        signature_image: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        state: v.pipe(AccountRoleStateEnumSchema, v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.optional(v.pipe(v.string(), v.url())),
        vehicle_capacity: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        vehicle_profile: v.optional(VehicleProfileEnumSchema),
        vehicle_registration_number: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
        vehicle_service_time_factor: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
        ),
        vehicle_speed_factor: v.optional(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/))),
      }),
    ),
  getAccountRolesId: oc
    .route({ method: 'GET', path: '/account_roles/{id}/', tags: ['account_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  putAccountRolesId: oc
    .route({ method: 'PUT', path: '/account_roles/{id}/', tags: ['account_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        account: v.pipe(v.string(), v.url()),
        activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        deleted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        display_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        email: v.pipe(v.pipe(v.string(), v.email()), v.metadata({ readOnly: true })),
        is_active: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        is_integration: v.optional(v.boolean()),
        is_manager: v.optional(v.boolean()),
        is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        is_worker: v.optional(v.boolean()),
        last_time_location: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        show_unassigned: v.optional(v.boolean()),
        signature_image: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        state: v.pipe(AccountRoleStateEnumSchema, v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.optional(v.pipe(v.string(), v.url())),
        vehicle_capacity: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        vehicle_profile: v.optional(VehicleProfileEnumSchema),
        vehicle_registration_number: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
        vehicle_service_time_factor: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
        ),
        vehicle_speed_factor: v.optional(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/))),
      }),
    ),
  deleteAccountRolesId: oc
    .route({
      method: 'DELETE',
      path: '/account_roles/{id}/',
      tags: ['account_roles'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  patchAccountRolesId: oc
    .route({ method: 'PATCH', path: '/account_roles/{id}/', tags: ['account_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        activated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleted_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        display_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        email: v.optional(v.pipe(v.pipe(v.string(), v.email()), v.metadata({ readOnly: true }))),
        is_active: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        is_integration: v.optional(v.boolean()),
        is_manager: v.optional(v.boolean()),
        is_on_duty: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        is_worker: v.optional(v.boolean()),
        last_time_location: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        show_unassigned: v.optional(v.boolean()),
        signature_image: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        state: v.optional(v.pipe(AccountRoleStateEnumSchema, v.metadata({ readOnly: true }))),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        user: v.optional(v.pipe(v.string(), v.url())),
        vehicle_capacity: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        vehicle_profile: v.optional(VehicleProfileEnumSchema),
        vehicle_registration_number: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
        vehicle_service_time_factor: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
        ),
        vehicle_speed_factor: v.optional(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/))),
      }),
    ),
  postAccountRolesIdActivate: oc
    .route({ method: 'POST', path: '/account_roles/{id}/activate/', tags: ['account_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        token: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ writeOnly: true }),
        ),
      }),
    ),
  postAccountRolesIdNotify: oc
    .route({ method: 'POST', path: '/account_roles/{id}/notify/', tags: ['account_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  getAccountRolesIdToken: oc
    .route({ method: 'GET', path: '/account_roles/{id}/token/', tags: ['account_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  getAccounts: oc.route({ method: 'GET', path: '/accounts/', tags: ['accounts'] }).input(
    v.object({
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  getAccountsId: oc
    .route({ method: 'GET', path: '/accounts/{id}/', tags: ['accounts'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putAccountsId: oc
    .route({ method: 'PUT', path: '/accounts/{id}/', tags: ['accounts'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        address: v.optional(v.nullable(NestedAddressSchema)),
        assignee_proximity_radius: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
        auto_assign_max_distance: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('How far can a task be auto assigned to a worker in meters?'),
          ),
        ),
        auto_assign_max_tasks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('How many tasks can be auto assigned to a worker?'),
          ),
        ),
        auto_assign_optimize: v.optional(
          v.pipe(v.boolean(), v.description('Check the optimizer results before assignment?')),
        ),
        auto_assign_orders: v.optional(v.boolean()),
        auto_assign_rotate: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            ),
          ),
        ),
        auto_assign_time_before: v.optional(v.nullable(v.string())),
        billing_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        billing_company: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        billing_method: v.pipe(AccountBillingMethodEnumSchema, v.metadata({ readOnly: true })),
        billing_name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        billing_vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        calendar_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
        country_code: v.optional(v.union([CountryCodeEnumSchema, BlankEnumSchema])),
        custom_integration_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        dashboard_task_template: v.pipe(v.string(), v.metadata({ readOnly: true })),
        dashboard_worker_limit: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.metadata({ readOnly: true }),
        ),
        date_format: v.optional(DateFormatEnumSchema),
        distance_units: v.optional(DistanceUnitsEnumSchema),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        feature_address_autosuggest_provider: v.optional(
          FeatureAddressAutosuggestProviderEnumSchema,
        ),
        feature_app_task_search: v.optional(v.boolean()),
        feature_change_task_account: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        feature_document_signing: v.optional(
          v.pipe(v.boolean(), v.description('Allow choosing documents to sign.')),
        ),
        feature_geocoding_country_code: v.pipe(
          CountryCodeEnumSchema,
          v.description('Limit geocoding to the selected country.'),
          v.metadata({ readOnly: true }),
        ),
        feature_navigation_app_selection: v.optional(v.boolean()),
        feature_navigation_use_address: v.optional(v.boolean()),
        feature_show_tutorial: v.optional(v.boolean()),
        feature_show_unassigned_to_workers: v.optional(v.boolean()),
        feature_task_accept: v.optional(v.boolean()),
        feature_task_created_sound: v.optional(v.boolean()),
        feature_task_reject: v.optional(v.boolean()),
        feature_tracker_reviews_allowed: v.optional(v.boolean()),
        language: v.optional(LanguageEnumSchema),
        managers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        notification_emails: v.optional(
          v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        ),
        optimization_objective: v.optional(
          v.pipe(
            ObjectiveEnumSchema,
            v.description('Specify the default objective for your optimizationions'),
          ),
        ),
        optimize_after_create: v.optional(v.boolean()),
        owner: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        reference_autogenerate: v.optional(v.boolean()),
        reference_length: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference_offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference_prefix: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        registry_code: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        review_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(AccountStateEnumSchema, v.metadata({ readOnly: true })),
        stripe_customer_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        stripe_payment_method_id: v.pipe(
          v.string(),
          v.description('Reflects current default payment method. For reference only. '),
          v.metadata({ readOnly: true }),
        ),
        task_duration: v.optional(v.object({})),
        task_expiry_duration_from_complete_after: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
        ),
        task_expiry_duration_from_complete_before: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
        ),
        task_expiry_state: v.optional(TaskExpiryStateEnumSchema),
        time_format: v.optional(TimeFormatEnumSchema),
        timezone: v.optional(TimezoneEnumSchema),
        type: v.optional(v.union([Type21dEnumSchema, BlankEnumSchema])),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        website: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        workers: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  patchAccountsId: oc
    .route({ method: 'PATCH', path: '/accounts/{id}/', tags: ['accounts'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        address: v.optional(v.nullable(NestedAddressSchema)),
        assignee_proximity_radius: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
        auto_assign_max_distance: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('How far can a task be auto assigned to a worker in meters?'),
          ),
        ),
        auto_assign_max_tasks: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('How many tasks can be auto assigned to a worker?'),
          ),
        ),
        auto_assign_optimize: v.optional(
          v.pipe(v.boolean(), v.description('Check the optimizer results before assignment?')),
        ),
        auto_assign_orders: v.optional(v.boolean()),
        auto_assign_rotate: v.optional(
          v.pipe(
            v.nullable(v.object({})),
            v.description(
              'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
            ),
          ),
        ),
        auto_assign_time_before: v.optional(v.nullable(v.string())),
        billing_address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        billing_company: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_country: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        billing_method: v.optional(
          v.pipe(AccountBillingMethodEnumSchema, v.metadata({ readOnly: true })),
        ),
        billing_name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        billing_phone: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        billing_vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        calendar_task_template: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        country_code: v.optional(v.union([CountryCodeEnumSchema, BlankEnumSchema])),
        custom_integration_url: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        dashboard_task_template: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        dashboard_worker_limit: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        date_format: v.optional(DateFormatEnumSchema),
        distance_units: v.optional(DistanceUnitsEnumSchema),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        feature_address_autosuggest_provider: v.optional(
          FeatureAddressAutosuggestProviderEnumSchema,
        ),
        feature_app_task_search: v.optional(v.boolean()),
        feature_change_task_account: v.optional(
          v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        ),
        feature_document_signing: v.optional(
          v.pipe(v.boolean(), v.description('Allow choosing documents to sign.')),
        ),
        feature_geocoding_country_code: v.optional(
          v.pipe(
            CountryCodeEnumSchema,
            v.description('Limit geocoding to the selected country.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        feature_navigation_app_selection: v.optional(v.boolean()),
        feature_navigation_use_address: v.optional(v.boolean()),
        feature_show_tutorial: v.optional(v.boolean()),
        feature_show_unassigned_to_workers: v.optional(v.boolean()),
        feature_task_accept: v.optional(v.boolean()),
        feature_task_created_sound: v.optional(v.boolean()),
        feature_task_reject: v.optional(v.boolean()),
        feature_tracker_reviews_allowed: v.optional(v.boolean()),
        language: v.optional(LanguageEnumSchema),
        managers: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        notification_emails: v.optional(
          v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        ),
        optimization_objective: v.optional(
          v.pipe(
            ObjectiveEnumSchema,
            v.description('Specify the default objective for your optimizationions'),
          ),
        ),
        optimize_after_create: v.optional(v.boolean()),
        owner: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        reference_autogenerate: v.optional(v.boolean()),
        reference_length: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference_offset: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference_prefix: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        registry_code: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        review_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        slug: v.optional(
          v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
        ),
        state: v.optional(v.pipe(AccountStateEnumSchema, v.metadata({ readOnly: true }))),
        stripe_customer_id: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        stripe_payment_method_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Reflects current default payment method. For reference only. '),
            v.metadata({ readOnly: true }),
          ),
        ),
        task_duration: v.optional(v.object({})),
        task_expiry_duration_from_complete_after: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
        ),
        task_expiry_duration_from_complete_before: v.optional(
          v.pipe(v.nullable(v.object({})), v.description('HH:mm:ss')),
        ),
        task_expiry_state: v.optional(TaskExpiryStateEnumSchema),
        time_format: v.optional(TimeFormatEnumSchema),
        timezone: v.optional(TimezoneEnumSchema),
        type: v.optional(v.union([Type21dEnumSchema, BlankEnumSchema])),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        vatin: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        website: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        workers: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  getAccountsIdBraintreeCustomer: oc
    .route({ method: 'GET', path: '/accounts/{id}/braintree_customer/', tags: ['accounts'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  postAccountsIdChangeOwner: oc
    .route({ method: 'POST', path: '/accounts/{id}/change_owner/', tags: ['accounts'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        owner: v.pipe(v.string(), v.url()),
      }),
    ),
  getAccountsIdManagers: oc
    .route({ method: 'GET', path: '/accounts/{id}/managers/', tags: ['accounts'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  postAccountsIdManagers: oc
    .route({ method: 'POST', path: '/accounts/{id}/managers/', tags: ['accounts'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        email: v.pipe(v.string(), v.email()),
        first_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        last_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        phone: v.pipe(v.string(), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  deleteAccountsIdManagers: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{id}/managers/',
      tags: ['accounts'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putAccountsIdStripeAttachPaymentMethod: oc
    .route({
      method: 'PUT',
      path: '/accounts/{id}/stripe_attach_payment_method/',
      tags: ['accounts'],
      description:
        "Action to (re)set the account stripe customer and payment method to new values.\nBy default the attached method will also be set as default.\nIf this is not desired, you can send\n\n    'set_default': False",
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        set_default: v.optional(v.optional(v.boolean(), true)),
        stripe_customer_id: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        stripe_payment_method_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Reflects current default payment method. For reference only. '),
        ),
      }),
    ),
  postAccountsIdStripeCreateSetupIntent: oc
    .route({
      method: 'POST',
      path: '/accounts/{id}/stripe_create_setup_intent/',
      tags: ['accounts'],
      description: 'Action to start a new setup intent.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        payment_method_id: v.pipe(v.string(), v.maxCodePoints(100)),
      }),
    ),
  putAccountsIdStripeCreateSetupIntent: oc
    .route({
      method: 'PUT',
      path: '/accounts/{id}/stripe_create_setup_intent/',
      tags: ['accounts'],
      description: 'Action to start a new setup intent.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        payment_method_id: v.pipe(v.string(), v.maxCodePoints(100)),
      }),
    ),
  putAccountsIdStripeDetachPaymentMethod: oc
    .route({
      method: 'PUT',
      path: '/accounts/{id}/stripe_detach_payment_method/',
      tags: ['accounts'],
      description:
        'Detached payment method from the customer.\nThe payment method itself will remain somewhere in stripe, but as its no longer linked to the customer,\nit might as well be deleted for us',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        stripe_payment_method_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Reflects current default payment method. For reference only. '),
        ),
      }),
    ),
  getAccountsIdStripeGetPaymentMethod: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/stripe_get_payment_method/',
      tags: ['accounts'],
      description:
        'Fetch a single payment method from stripe.\nThis will also return non-attached payment methods (from setup intents for example)',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getAccountsIdStripeGetSetupAttempt: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/stripe_get_setup_attempt/',
      tags: ['accounts'],
      description: 'Fetch a single setup intent',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getAccountsIdStripeGetSetupIntent: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/stripe_get_setup_intent/',
      tags: ['accounts'],
      description: 'Fetch a single setup intent',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getAccountsIdStripePaymentMethods: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/stripe_payment_methods/',
      tags: ['accounts'],
      description:
        'Fetch all customer payment methods.\nThis includes all attached payment methods, default method_id',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putAccountsIdStripeSetDefaultPaymentMethod: oc
    .route({
      method: 'PUT',
      path: '/accounts/{id}/stripe_set_default_payment_method/',
      tags: ['accounts'],
      description: 'Action to set a payment method to default.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        stripe_payment_method_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Reflects current default payment method. For reference only. '),
        ),
      }),
    ),
  getAccountsIdStripeSetupIntents: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/stripe_setup_intents/',
      tags: ['accounts'],
      description: 'Fetch existing setup intents',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getAccountsIdWorkers: oc
    .route({ method: 'GET', path: '/accounts/{id}/workers/', tags: ['accounts'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  postAccountsIdWorkers: oc
    .route({ method: 'POST', path: '/accounts/{id}/workers/', tags: ['accounts'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        email: v.pipe(v.string(), v.email()),
        first_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        last_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        phone: v.pipe(v.string(), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  deleteAccountsIdWorkers: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{id}/workers/',
      tags: ['accounts'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getAddons: oc.route({ method: 'GET', path: '/addons/', tags: ['addons'] }).input(
    v.object({
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  getAddonsId: oc
    .route({ method: 'GET', path: '/addons/{id}/', tags: ['addons'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  postAuthenticate: oc
    .route({ method: 'POST', path: '/authenticate/', tags: ['authenticate'] })
    .input(AuthTokenSchema)
    .output(AuthTokenSchema),
  getBillingCustomers: oc
    .route({ method: 'GET', path: '/billing/customers/', tags: ['billing'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  postBillingCustomers: oc
    .route({ method: 'POST', path: '/billing/customers/', tags: ['billing'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        braintree_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(36)))),
        company: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        payment_method_nonce: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(14))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        vat: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        website: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      }),
    ),
  getBillingCustomersId: oc
    .route({ method: 'GET', path: '/billing/customers/{id}/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putBillingCustomersId: oc
    .route({ method: 'PUT', path: '/billing/customers/{id}/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        braintree_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(36)))),
        company: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        payment_method_nonce: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(14))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        vat: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        website: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      }),
    ),
  patchBillingCustomersId: oc
    .route({ method: 'PATCH', path: '/billing/customers/{id}/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        braintree_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(36)))),
        company: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(255))),
        payment_method_nonce: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(250)))),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(14))),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        vat: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        website: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      }),
    ),
  getBillingCustomersIdClientToken: oc
    .route({ method: 'GET', path: '/billing/customers/{id}/client_token/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getBillingInvoices: oc
    .route({ method: 'GET', path: '/billing/invoices/', tags: ['billing'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        billing_method: v.optional(v.picklist(['braintree', 'invoice', 'stripe'])),
        confirmed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        confirmed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        confirmed_at__gt: v.optional(v.string()),
        confirmed_at__gt_or_isnull: v.optional(v.string()),
        confirmed_at__gte: v.optional(v.string()),
        confirmed_at__gte_or_isnull: v.optional(v.string()),
        confirmed_at__lt: v.optional(v.string()),
        confirmed_at__lt_or_isnull: v.optional(v.string()),
        confirmed_at__lte: v.optional(v.string()),
        confirmed_at__lte_or_isnull: v.optional(v.string()),
        created_at: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        state: v.optional(v.picklist(['draft', 'confirmed', 'overdue', 'paid', 'cancelled'])),
      }),
    ),
  getBillingInvoicesId: oc
    .route({ method: 'GET', path: '/billing/invoices/{id}/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putBillingInvoicesId: oc
    .route({ method: 'PUT', path: '/billing/invoices/{id}/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(InvoiceAccountSchema, v.metadata({ readOnly: true })),
        billing_method: v.pipe(InvoiceBillingMethodEnumSchema, v.metadata({ readOnly: true })),
        confirmed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        confirmed_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        currency: v.pipe(v.string(), v.metadata({ readOnly: true })),
        due_date: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        items: v.pipe(v.array(InvoiceItemSchema), v.metadata({ readOnly: true })),
        paid_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        period: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('Indicates what period the price was calculated for'),
          v.metadata({ readOnly: true }),
        ),
        pricing: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(InvoiceStateEnumSchema, v.metadata({ readOnly: true })),
        total_no_vat: v.pipe(
          v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
          v.metadata({ readOnly: true }),
        ),
        total_vat: v.pipe(
          v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
          v.metadata({ readOnly: true }),
        ),
        total_with_vat: v.pipe(
          v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
          v.metadata({ readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        vat: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      }),
    ),
  patchBillingInvoicesId: oc
    .route({ method: 'PATCH', path: '/billing/invoices/{id}/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(InvoiceAccountSchema, v.metadata({ readOnly: true }))),
        billing_method: v.optional(
          v.pipe(InvoiceBillingMethodEnumSchema, v.metadata({ readOnly: true })),
        ),
        confirmed_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        confirmed_by: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        currency: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        due_date: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        items: v.optional(v.pipe(v.array(InvoiceItemSchema), v.metadata({ readOnly: true }))),
        paid_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        period: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('Indicates what period the price was calculated for'),
            v.metadata({ readOnly: true }),
          ),
        ),
        pricing: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(v.pipe(InvoiceStateEnumSchema, v.metadata({ readOnly: true }))),
        total_no_vat: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
            v.metadata({ readOnly: true }),
          ),
        ),
        total_vat: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
            v.metadata({ readOnly: true }),
          ),
        ),
        total_with_vat: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
            v.metadata({ readOnly: true }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        vat: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      }),
    ),
  postBillingInvoicesIdMarkAsPaid: oc
    .route({ method: 'POST', path: '/billing/invoices/{id}/mark_as_paid/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(InvoiceAccountSchema, v.metadata({ readOnly: true })),
        billing_method: v.pipe(InvoiceBillingMethodEnumSchema, v.metadata({ readOnly: true })),
        confirmed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        confirmed_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        currency: v.pipe(v.string(), v.metadata({ readOnly: true })),
        due_date: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        ),
        items: v.pipe(v.array(InvoiceItemSchema), v.metadata({ readOnly: true })),
        paid_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        period: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.description('Indicates what period the price was calculated for'),
          v.metadata({ readOnly: true }),
        ),
        pricing: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(InvoiceStateEnumSchema, v.metadata({ readOnly: true })),
        total_no_vat: v.pipe(
          v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
          v.metadata({ readOnly: true }),
        ),
        total_vat: v.pipe(
          v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
          v.metadata({ readOnly: true }),
        ),
        total_with_vat: v.pipe(
          v.pipe(v.string(), v.regex(/^-?\d{0,7}(?:\.\d{0,2})?$/)),
          v.metadata({ readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        vat: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      }),
    ),
  getBillingStripePayments: oc
    .route({ method: 'GET', path: '/billing/stripe_payments/', tags: ['billing'] })
    .input(
      v.object({
        billable_account: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        invoice: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        state: v.optional(
          v.picklist(['draft', 'failed', 'saved', 'settled', 'rejected', 'retried', 'cancelled']),
        ),
        stripe_state: v.optional(
          v.union([
            v.null(),
            v.literal('requires_payment_method'),
            v.literal('requires_confirmation'),
            v.literal('requires_capture'),
            v.literal('requires_action'),
            v.literal('processing'),
            v.literal('succeeded'),
            v.literal('canceled'),
          ]),
        ),
      }),
    ),
  getBillingStripePaymentsId: oc
    .route({ method: 'GET', path: '/billing/stripe_payments/{id}/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getBillingTransactions: oc
    .route({ method: 'GET', path: '/billing/transactions/', tags: ['billing'] })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        customer: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        invoice__account: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        state: v.optional(
          v.picklist([
            'draft',
            'failed',
            'saved',
            'settled',
            'rejected',
            'voided',
            'refunded',
            'retried',
            'cancelled',
            'imported',
          ]),
        ),
      }),
    ),
  getBillingTransactionsId: oc
    .route({ method: 'GET', path: '/billing/transactions/{id}/', tags: ['billing'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getClientRoles: oc.route({ method: 'GET', path: '/client_roles/', tags: ['client_roles'] }).input(
    v.object({
      account: v.optional(v.string()),
      client: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      is_active: v.optional(v.string()),
      is_manager: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
      user: v.optional(v.string()),
    }),
  ),
  postClientRoles: oc
    .route({ method: 'POST', path: '/client_roles/', tags: ['client_roles'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        client: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Designates whether this Client Role should be treated as active.'),
          ),
        ),
        is_manager: v.optional(v.boolean()),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.pipe(v.string(), v.url()),
      }),
    ),
  getClientRolesId: oc
    .route({ method: 'GET', path: '/client_roles/{id}/', tags: ['client_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putClientRolesId: oc
    .route({ method: 'PUT', path: '/client_roles/{id}/', tags: ['client_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        client: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Designates whether this Client Role should be treated as active.'),
          ),
        ),
        is_manager: v.optional(v.boolean()),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.pipe(v.string(), v.url()),
      }),
    ),
  patchClientRolesId: oc
    .route({ method: 'PATCH', path: '/client_roles/{id}/', tags: ['client_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        client: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Designates whether this Client Role should be treated as active.'),
          ),
        ),
        is_manager: v.optional(v.boolean()),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        user: v.optional(v.pipe(v.string(), v.url())),
      }),
    ),
  postClientRolesIdNotify: oc
    .route({ method: 'POST', path: '/client_roles/{id}/notify/', tags: ['client_roles'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        client: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Designates whether this Client Role should be treated as active.'),
          ),
        ),
        is_manager: v.optional(v.boolean()),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.pipe(v.string(), v.url()),
      }),
    ),
  getClients: oc.route({ method: 'GET', path: '/clients/', tags: ['clients'] }).input(
    v.object({
      account: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      slug: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postClients: oc
    .route({ method: 'POST', path: '/clients/', tags: ['clients'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        archived: v.optional(v.boolean()),
        contact_addresses: v.pipe(
          v.array(v.record(v.string(), v.any())),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(v.string(), v.maxCodePoints(200)),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
          v.metadata({ readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getClientsId: oc
    .route({ method: 'GET', path: '/clients/{id}/', tags: ['clients'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putClientsId: oc
    .route({ method: 'PUT', path: '/clients/{id}/', tags: ['clients'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        archived: v.optional(v.boolean()),
        contact_addresses: v.pipe(
          v.array(v.record(v.string(), v.any())),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(v.string(), v.maxCodePoints(200)),
        slug: v.pipe(
          v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)),
          v.metadata({ readOnly: true }),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  patchClientsId: oc
    .route({ method: 'PATCH', path: '/clients/{id}/', tags: ['clients'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        archived: v.optional(v.boolean()),
        contact_addresses: v.optional(
          v.pipe(v.array(v.record(v.string(), v.any())), v.metadata({ readOnly: true })),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
        slug: v.optional(
          v.pipe(v.pipe(v.string(), v.regex(/^[-a-zA-Z0-9_]+$/)), v.metadata({ readOnly: true })),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  getConfigurations: oc
    .route({ method: 'GET', path: '/configurations/', tags: ['configurations'] })
    .input(
      v.object({
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getContactAddressExports: oc
    .route({
      method: 'GET',
      path: '/contact_address_exports/',
      tags: ['contact_address_exports'],
      description:
        'This view has multiple renderer classes available: `json` and `xlsx`. In order to export the data as an excel file, just set query argument `format` to `xlsx`.When downloading `xlsx` format, use Accept header `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet; version=...`\n\nThe user can request what fields and in what order will be rendered using query argument `fields`. This is a comma separated list of field names used in the API.\n\nWhen exporting to **excel**, the column names may be changed based on pre-defined field names and width mapping.\n\nAvailable since version 2.2.1',
    })
    .input(
      v.object({
        account: v.optional(v.string()),
        address__apartment_number: v.optional(v.string()),
        address__apartment_number__icontains: v.optional(v.string()),
        address__apartment_number__iexact: v.optional(v.string()),
        address__apartment_number__iregex: v.optional(v.string()),
        address__apartment_number__istartswith: v.optional(v.string()),
        address__apartment_number__search: v.optional(v.string()),
        address__city: v.optional(v.string()),
        address__city__icontains: v.optional(v.string()),
        address__city__iexact: v.optional(v.string()),
        address__city__iregex: v.optional(v.string()),
        address__city__istartswith: v.optional(v.string()),
        address__city__search: v.optional(v.string()),
        address__country: v.optional(v.string()),
        address__country__icontains: v.optional(v.string()),
        address__country__iexact: v.optional(v.string()),
        address__country__iregex: v.optional(v.string()),
        address__country__istartswith: v.optional(v.string()),
        address__country__search: v.optional(v.string()),
        address__country_code: v.optional(v.string()),
        address__country_code__icontains: v.optional(v.string()),
        address__country_code__iexact: v.optional(v.string()),
        address__country_code__iregex: v.optional(v.string()),
        address__country_code__istartswith: v.optional(v.string()),
        address__country_code__search: v.optional(v.string()),
        address__formatted_address: v.optional(v.string()),
        address__formatted_address__icontains: v.optional(v.string()),
        address__formatted_address__iexact: v.optional(v.string()),
        address__formatted_address__iregex: v.optional(v.string()),
        address__formatted_address__istartswith: v.optional(v.string()),
        address__formatted_address__search: v.optional(v.string()),
        address__postal_code: v.optional(v.string()),
        address__postal_code__icontains: v.optional(v.string()),
        address__postal_code__iexact: v.optional(v.string()),
        address__postal_code__iregex: v.optional(v.string()),
        address__postal_code__istartswith: v.optional(v.string()),
        address__postal_code__search: v.optional(v.string()),
        address__state: v.optional(v.string()),
        address__state__icontains: v.optional(v.string()),
        address__state__iexact: v.optional(v.string()),
        address__state__iregex: v.optional(v.string()),
        address__state__istartswith: v.optional(v.string()),
        address__state__search: v.optional(v.string()),
        address__street: v.optional(v.string()),
        address__street__icontains: v.optional(v.string()),
        address__street__iexact: v.optional(v.string()),
        address__street__iregex: v.optional(v.string()),
        address__street__istartswith: v.optional(v.string()),
        address__street__search: v.optional(v.string()),
        contact__company: v.optional(v.string()),
        contact__company__icontains: v.optional(v.string()),
        contact__company__iexact: v.optional(v.string()),
        contact__company__iregex: v.optional(v.string()),
        contact__company__istartswith: v.optional(v.string()),
        contact__company__search: v.optional(v.string()),
        contact__emails__contained_by: v.optional(v.string()),
        contact__emails__contains: v.optional(v.string()),
        contact__emails__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__emails__overlap: v.optional(v.string()),
        contact__name: v.optional(v.string()),
        contact__notes: v.optional(v.string()),
        contact__notes__icontains: v.optional(v.string()),
        contact__notes__iexact: v.optional(v.string()),
        contact__notes__iregex: v.optional(v.string()),
        contact__notes__istartswith: v.optional(v.string()),
        contact__notes__search: v.optional(v.string()),
        contact__phones__contained_by: v.optional(v.string()),
        contact__phones__contains: v.optional(v.string()),
        contact__phones__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__phones__overlap: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        fields: v.optional(v.string()),
        format: v.optional(v.optional(v.picklist(['json', 'xlsx']), 'json')),
        is_orderer: v.optional(v.string()),
        is_receiver: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        search: v.optional(v.string()),
        source: v.optional(v.string()),
        sourcecontact__name__icontains: v.optional(v.string()),
        sourcecontact__name__iexact: v.optional(v.string()),
        sourcecontact__name__iregex: v.optional(v.string()),
        sourcecontact__name__istartswith: v.optional(v.string()),
        sourcecontact__name__search: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  getContactAddressImport: oc
    .route({ method: 'GET', path: '/contact_address_import/', tags: ['contact_address_import'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        completed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__gt: v.optional(v.string()),
        completed_at__gt_or_isnull: v.optional(v.string()),
        completed_at__gte: v.optional(v.string()),
        completed_at__gte_or_isnull: v.optional(v.string()),
        completed_at__lt: v.optional(v.string()),
        completed_at__lt_or_isnull: v.optional(v.string()),
        completed_at__lte: v.optional(v.string()),
        completed_at__lte_or_isnull: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        failed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        failed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        failed_at__gt: v.optional(v.string()),
        failed_at__gt_or_isnull: v.optional(v.string()),
        failed_at__gte: v.optional(v.string()),
        failed_at__gte_or_isnull: v.optional(v.string()),
        failed_at__lt: v.optional(v.string()),
        failed_at__lt_or_isnull: v.optional(v.string()),
        failed_at__lte: v.optional(v.string()),
        failed_at__lte_or_isnull: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        started_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        started_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        started_at__gt: v.optional(v.string()),
        started_at__gt_or_isnull: v.optional(v.string()),
        started_at__gte: v.optional(v.string()),
        started_at__gte_or_isnull: v.optional(v.string()),
        started_at__lt: v.optional(v.string()),
        started_at__lt_or_isnull: v.optional(v.string()),
        started_at__lte: v.optional(v.string()),
        started_at__lte_or_isnull: v.optional(v.string()),
        state: v.optional(v.picklist(['pending', 'started', 'completed', 'failed'])),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  postContactAddressImport: oc
    .route({
      method: 'POST',
      path: '/contact_address_import/',
      tags: ['contact_address_import'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        celery_task_id: v.pipe(v.string(), v.metadata({ readOnly: true })),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        contact_addresses_created: v.pipe(
          v.array(v.pipe(v.string(), v.url())),
          v.metadata({ readOnly: true }),
        ),
        contact_addresses_data: v.pipe(
          v.array(v.record(v.string(), v.any())),
          v.metadata({ writeOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        errors: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        started_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(TasksBackgroundImportStateEnumSchema, v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getContactAddressImportId: oc
    .route({
      method: 'GET',
      path: '/contact_address_import/{id}/',
      tags: ['contact_address_import'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getContactAddresses: oc
    .route({ method: 'GET', path: '/contact_addresses/', tags: ['contact_addresses'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        address__apartment_number: v.optional(v.string()),
        address__apartment_number__icontains: v.optional(v.string()),
        address__apartment_number__iexact: v.optional(v.string()),
        address__apartment_number__iregex: v.optional(v.string()),
        address__apartment_number__istartswith: v.optional(v.string()),
        address__apartment_number__search: v.optional(v.string()),
        address__city: v.optional(v.string()),
        address__city__icontains: v.optional(v.string()),
        address__city__iexact: v.optional(v.string()),
        address__city__iregex: v.optional(v.string()),
        address__city__istartswith: v.optional(v.string()),
        address__city__search: v.optional(v.string()),
        address__country: v.optional(v.string()),
        address__country__icontains: v.optional(v.string()),
        address__country__iexact: v.optional(v.string()),
        address__country__iregex: v.optional(v.string()),
        address__country__istartswith: v.optional(v.string()),
        address__country__search: v.optional(v.string()),
        address__country_code: v.optional(v.string()),
        address__country_code__icontains: v.optional(v.string()),
        address__country_code__iexact: v.optional(v.string()),
        address__country_code__iregex: v.optional(v.string()),
        address__country_code__istartswith: v.optional(v.string()),
        address__country_code__search: v.optional(v.string()),
        address__formatted_address: v.optional(v.string()),
        address__formatted_address__icontains: v.optional(v.string()),
        address__formatted_address__iexact: v.optional(v.string()),
        address__formatted_address__iregex: v.optional(v.string()),
        address__formatted_address__istartswith: v.optional(v.string()),
        address__formatted_address__search: v.optional(v.string()),
        address__postal_code: v.optional(v.string()),
        address__postal_code__icontains: v.optional(v.string()),
        address__postal_code__iexact: v.optional(v.string()),
        address__postal_code__iregex: v.optional(v.string()),
        address__postal_code__istartswith: v.optional(v.string()),
        address__postal_code__search: v.optional(v.string()),
        address__state: v.optional(v.string()),
        address__state__icontains: v.optional(v.string()),
        address__state__iexact: v.optional(v.string()),
        address__state__iregex: v.optional(v.string()),
        address__state__istartswith: v.optional(v.string()),
        address__state__search: v.optional(v.string()),
        address__street: v.optional(v.string()),
        address__street__icontains: v.optional(v.string()),
        address__street__iexact: v.optional(v.string()),
        address__street__iregex: v.optional(v.string()),
        address__street__istartswith: v.optional(v.string()),
        address__street__search: v.optional(v.string()),
        client: v.optional(v.string()),
        contact__company: v.optional(v.string()),
        contact__company__icontains: v.optional(v.string()),
        contact__company__iexact: v.optional(v.string()),
        contact__company__iregex: v.optional(v.string()),
        contact__company__istartswith: v.optional(v.string()),
        contact__company__search: v.optional(v.string()),
        contact__emails__contained_by: v.optional(v.string()),
        contact__emails__contains: v.optional(v.string()),
        contact__emails__icontains: v.optional(v.string()),
        contact__emails__iexact: v.optional(v.string()),
        contact__emails__iregex: v.optional(v.string()),
        contact__emails__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__emails__istartswith: v.optional(v.string()),
        contact__emails__overlap: v.optional(v.string()),
        contact__emails__search: v.optional(v.string()),
        contact__name: v.optional(v.string()),
        contact__name__icontains: v.optional(v.string()),
        contact__name__iexact: v.optional(v.string()),
        contact__name__iregex: v.optional(v.string()),
        contact__name__istartswith: v.optional(v.string()),
        contact__name__search: v.optional(v.string()),
        contact__notes: v.optional(v.string()),
        contact__notes__icontains: v.optional(v.string()),
        contact__notes__iexact: v.optional(v.string()),
        contact__notes__iregex: v.optional(v.string()),
        contact__notes__istartswith: v.optional(v.string()),
        contact__notes__search: v.optional(v.string()),
        contact__phones__contained_by: v.optional(v.string()),
        contact__phones__contains: v.optional(v.string()),
        contact__phones__icontains: v.optional(v.string()),
        contact__phones__iexact: v.optional(v.string()),
        contact__phones__iregex: v.optional(v.string()),
        contact__phones__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__phones__istartswith: v.optional(v.string()),
        contact__phones__overlap: v.optional(v.string()),
        contact__phones__search: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        is_orderer: v.optional(v.string()),
        is_receiver: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        search: v.optional(v.string()),
        source: v.optional(v.string()),
        source__icontains: v.optional(v.string()),
        source__iexact: v.optional(v.string()),
        source__iregex: v.optional(v.string()),
        source__istartswith: v.optional(v.string()),
        source__search: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  postContactAddresses: oc
    .route({
      method: 'POST',
      path: '/contact_addresses/',
      tags: ['contact_addresses'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        address: NestedAddressSchema,
        client: v.optional(v.pipe(v.string(), v.url())),
        contact: NestedContactSchema,
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_orderer: v.optional(v.boolean()),
        is_receiver: v.optional(v.boolean()),
        source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getContactAddressesId: oc
    .route({ method: 'GET', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putContactAddressesId: oc
    .route({ method: 'PUT', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        address: NestedAddressSchema,
        client: v.optional(v.pipe(v.string(), v.url())),
        contact: NestedContactSchema,
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        is_orderer: v.optional(v.boolean()),
        is_receiver: v.optional(v.boolean()),
        source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  patchContactAddressesId: oc
    .route({ method: 'PATCH', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        address: v.optional(NestedAddressSchema),
        client: v.optional(v.pipe(v.string(), v.url())),
        contact: v.optional(NestedContactSchema),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        is_orderer: v.optional(v.boolean()),
        is_receiver: v.optional(v.boolean()),
        source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  getDevices: oc.route({ method: 'GET', path: '/devices/', tags: ['devices'] }).input(
    v.object({
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      user: v.optional(v.string()),
      user__account_roles__account: v.optional(v.string()),
    }),
  ),
  postDevices: oc
    .route({ method: 'POST', path: '/devices/', tags: ['devices'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        battery_level: v.optional(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
        ),
        brand: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        build_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        device_country: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(2)))),
        device_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        device_locale: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        free_disk_storage: v.optional(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775808n),
            ),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        ios_app_tracking_permission: v.optional(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
        ),
        is_charging: v.optional(v.nullable(v.boolean())),
        location_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        manufacturer: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        model: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        motion_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        notification_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        readable_version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        system_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        system_version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        timezone: v.optional(v.union([TimezoneEnumSchema, BlankEnumSchema])),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.pipe(v.string(), v.url()),
        version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      }),
    ),
  getDevicesId: oc
    .route({ method: 'GET', path: '/devices/{id}/', tags: ['devices'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getDocsSchema: oc
    .route({
      method: 'GET',
      path: '/docs/schema/',
      tags: ['docs'],
      description:
        'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'yaml'])),
        lang: v.optional(
          v.picklist(['de', 'en', 'es', 'et', 'fi', 'fr', 'it', 'lt', 'lv', 'pl', 'ru', 'sv']),
        ),
      }),
    ),
  getDocuments: oc.route({ method: 'GET', path: '/documents/', tags: ['documents'] }).input(
    v.object({
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      created_by: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      created_by__in: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      filename__icontains: v.optional(v.string()),
      filename__iexact: v.optional(v.string()),
      filename__iregex: v.optional(v.string()),
      filename__istartswith: v.optional(v.string()),
      filename__search: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      mimetype: v.optional(v.string()),
      order: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      source: v.optional(v.picklist(['web', 'mobile', 'integration'])),
      task: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postDocuments: oc
    .route({ method: 'POST', path: '/documents/', tags: ['documents'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        description: v.optional(v.string()),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        file: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        file_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        file_upload: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        mimetype: v.pipe(v.string(), v.metadata({ readOnly: true })),
        order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        source: v.optional(
          v.nullable(v.union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        task: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        thumbnail: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        visible_to_client: v.optional(v.boolean()),
        visible_to_worker: v.optional(v.boolean()),
      }),
    ),
  postDocumentsBatchDelete: oc
    .route({
      method: 'POST',
      path: '/documents/batch_delete/',
      tags: ['documents'],
      description: 'Available from version 2.4.2',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        documents: v.array(v.pipe(v.string(), v.url())),
      }),
    ),
  getDocumentsId: oc
    .route({ method: 'GET', path: '/documents/{id}/', tags: ['documents'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  deleteDocumentsId: oc
    .route({
      method: 'DELETE',
      path: '/documents/{id}/',
      tags: ['documents'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getEmails: oc.route({ method: 'GET', path: '/emails/', tags: ['emails'] }).input(
    v.object({
      account: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      external_id: v.optional(v.string()),
      external_id__icontains: v.optional(v.string()),
      failed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      failed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      failed_at__gt: v.optional(v.string()),
      failed_at__gt_or_isnull: v.optional(v.string()),
      failed_at__gte: v.optional(v.string()),
      failed_at__gte_or_isnull: v.optional(v.string()),
      failed_at__lt: v.optional(v.string()),
      failed_at__lt_or_isnull: v.optional(v.string()),
      failed_at__lte: v.optional(v.string()),
      failed_at__lte_or_isnull: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      from_email: v.optional(v.string()),
      from_email__icontains: v.optional(v.string()),
      id: v.optional(v.string()),
      message: v.optional(v.string()),
      message__icontains: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      received_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      received_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      received_at__gt: v.optional(v.string()),
      received_at__gt_or_isnull: v.optional(v.string()),
      received_at__gte: v.optional(v.string()),
      received_at__gte_or_isnull: v.optional(v.string()),
      received_at__lt: v.optional(v.string()),
      received_at__lt_or_isnull: v.optional(v.string()),
      received_at__lte: v.optional(v.string()),
      received_at__lte_or_isnull: v.optional(v.string()),
      reply_to_email: v.optional(v.string()),
      reply_to_email__icontains: v.optional(v.string()),
      search: v.optional(v.string()),
      sent_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      sent_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      sent_at__gt: v.optional(v.string()),
      sent_at__gt_or_isnull: v.optional(v.string()),
      sent_at__gte: v.optional(v.string()),
      sent_at__gte_or_isnull: v.optional(v.string()),
      sent_at__lt: v.optional(v.string()),
      sent_at__lt_or_isnull: v.optional(v.string()),
      sent_at__lte: v.optional(v.string()),
      sent_at__lte_or_isnull: v.optional(v.string()),
      state: v.optional(v.picklist(['queued', 'over_quota', 'sent', 'failed', 'received'])),
      state__in: v.optional(v.string()),
      subject: v.optional(v.string()),
      subject__icontains: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postEmails: oc
    .route({ method: 'POST', path: '/emails/', tags: ['emails'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        from_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        message: v.string(),
        notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        received_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        reply_to_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        sent_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
        subject: v.pipe(v.string(), v.maxCodePoints(250)),
        to_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getEmailsId: oc
    .route({ method: 'GET', path: '/emails/{id}/', tags: ['emails'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putEmailsId: oc
    .route({ method: 'PUT', path: '/emails/{id}/', tags: ['emails'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        from_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        message: v.string(),
        notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        received_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        reply_to_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        sent_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
        subject: v.pipe(v.string(), v.maxCodePoints(250)),
        to_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  deleteEmailsId: oc
    .route({
      method: 'DELETE',
      path: '/emails/{id}/',
      tags: ['emails'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchEmailsId: oc
    .route({ method: 'PATCH', path: '/emails/{id}/', tags: ['emails'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
        failed_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        from_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        message: v.optional(v.string()),
        notification: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        received_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        reply_to_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        sender: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        sent_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true }))),
        subject: v.optional(v.pipe(v.string(), v.maxCodePoints(250))),
        to_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  postEmailsIdResend: oc
    .route({ method: 'POST', path: '/emails/{id}/resend/', tags: ['emails'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        from_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        message: v.string(),
        notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        received_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        reply_to_email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        sent_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
        subject: v.pipe(v.string(), v.maxCodePoints(250)),
        to_emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getExports: oc.route({ method: 'GET', path: '/exports/', tags: ['exports'] }).input(
    v.object({
      account: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postExports: oc
    .route({ method: 'POST', path: '/exports/', tags: ['exports'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        export_model: ExportModelEnumSchema,
        field_names: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        link: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getExportsId: oc
    .route({ method: 'GET', path: '/exports/{id}/', tags: ['exports'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putExportsId: oc
    .route({ method: 'PUT', path: '/exports/{id}/', tags: ['exports'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        export_model: ExportModelEnumSchema,
        field_names: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
        link: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  deleteExportsId: oc
    .route({
      method: 'DELETE',
      path: '/exports/{id}/',
      tags: ['exports'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchExportsId: oc
    .route({ method: 'PATCH', path: '/exports/{id}/', tags: ['exports'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        export_model: v.optional(ExportModelEnumSchema),
        field_names: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
        link: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  getFileUploads: oc.route({ method: 'GET', path: '/file_uploads/', tags: ['file_uploads'] }).input(
    v.object({
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      created_by: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      created_by__in: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      filename__icontains: v.optional(v.string()),
      filename__iexact: v.optional(v.string()),
      filename__iregex: v.optional(v.string()),
      filename__istartswith: v.optional(v.string()),
      filename__search: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      source: v.optional(v.picklist(['web', 'mobile', 'integration'])),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postFileUploads: oc
    .route({ method: 'POST', path: '/file_uploads/', tags: ['file_uploads'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        file: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        file_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ writeOnly: true }),
        ),
        file_type: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.metadata({ writeOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        s3_signature: v.pipe(
          v.nullable(v.record(v.string(), v.any())),
          v.metadata({ readOnly: true }),
        ),
        source: v.optional(
          v.nullable(v.union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getFileUploadsId: oc
    .route({ method: 'GET', path: '/file_uploads/{id}/', tags: ['file_uploads'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getFormrules: oc.route({ method: 'GET', path: '/formrules/', tags: ['formrules'] }).input(
    v.object({
      account: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
    }),
  ),
  postFormrules: oc
    .route({ method: 'POST', path: '/formrules/', tags: ['formrules'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.optional(v.boolean()),
        name: v.pipe(v.string(), v.maxCodePoints(50)),
        pdf_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
        rules: v.record(v.string(), v.any()),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        view_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
      }),
    ),
  getFormrulesId: oc
    .route({ method: 'GET', path: '/formrules/{id}/', tags: ['formrules'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putFormrulesId: oc
    .route({ method: 'PUT', path: '/formrules/{id}/', tags: ['formrules'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        is_active: v.optional(v.boolean()),
        name: v.pipe(v.string(), v.maxCodePoints(50)),
        pdf_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
        rules: v.record(v.string(), v.any()),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        view_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
      }),
    ),
  deleteFormrulesId: oc
    .route({
      method: 'DELETE',
      path: '/formrules/{id}/',
      tags: ['formrules'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchFormrulesId: oc
    .route({ method: 'PATCH', path: '/formrules/{id}/', tags: ['formrules'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        edit_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        is_active: v.optional(v.boolean()),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        pdf_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
        rules: v.optional(v.record(v.string(), v.any())),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        view_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
      }),
    ),
  postIntegrations: oc
    .route({ method: 'POST', path: '/integrations/', tags: ['integrations'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(v.string(), v.maxCodePoints(200)),
        notes: v.optional(v.string()),
        user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getMetafields: oc.route({ method: 'GET', path: '/metafields/', tags: ['metafields'] }).input(
    v.object({
      account: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      is_editable: v.optional(v.string()),
      is_editable_assignee: v.optional(v.string()),
      is_persistent: v.optional(v.string()),
      is_required: v.optional(v.string()),
      is_searchable: v.optional(v.string()),
      key: v.optional(v.string()),
      label: v.optional(v.string()),
      namespace: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      show_in_detail_view: v.optional(v.string()),
      show_in_list_view: v.optional(v.string()),
      show_in_mobile_app: v.optional(v.string()),
      show_in_pod: v.optional(v.string()),
      show_when_task_type_assignment: v.optional(v.string()),
      show_when_task_type_drop_off: v.optional(v.string()),
      show_when_task_type_pick_up: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
      value_type: v.optional(v.picklist(['string', 'integer', 'decimal', 'choice'])),
    }),
  ),
  postMetafields: oc
    .route({ method: 'POST', path: '/metafields/', tags: ['metafields'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        choices: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
        choices_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        field_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_editable: v.optional(v.pipe(v.boolean(), v.description('Editable by manager'))),
        is_editable_assignee: v.optional(
          v.pipe(v.boolean(), v.description('Editable by assignee')),
        ),
        is_persistent: v.optional(
          v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
        ),
        is_required: v.optional(v.boolean()),
        is_searchable: v.optional(v.boolean()),
        key: v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        namespace: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)), 'gsmtasks'),
        ),
        ordering: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
        show_in_detail_view: v.optional(v.boolean()),
        show_in_list_view: v.optional(v.boolean()),
        show_in_mobile_app: v.optional(v.boolean()),
        show_in_pod: v.optional(v.boolean()),
        show_when_task_type_assignment: v.optional(v.boolean()),
        show_when_task_type_drop_off: v.optional(v.boolean()),
        show_when_task_type_pick_up: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        value_type: v.optional(ValueTypeEnumSchema),
      }),
    ),
  getMetafieldsId: oc
    .route({ method: 'GET', path: '/metafields/{id}/', tags: ['metafields'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putMetafieldsId: oc
    .route({ method: 'PUT', path: '/metafields/{id}/', tags: ['metafields'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        choices: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
        choices_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        field_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        is_editable: v.optional(v.pipe(v.boolean(), v.description('Editable by manager'))),
        is_editable_assignee: v.optional(
          v.pipe(v.boolean(), v.description('Editable by assignee')),
        ),
        is_persistent: v.optional(
          v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
        ),
        is_required: v.optional(v.boolean()),
        is_searchable: v.optional(v.boolean()),
        key: v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        namespace: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)), 'gsmtasks'),
        ),
        ordering: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
        show_in_detail_view: v.optional(v.boolean()),
        show_in_list_view: v.optional(v.boolean()),
        show_in_mobile_app: v.optional(v.boolean()),
        show_in_pod: v.optional(v.boolean()),
        show_when_task_type_assignment: v.optional(v.boolean()),
        show_when_task_type_drop_off: v.optional(v.boolean()),
        show_when_task_type_pick_up: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        value_type: v.optional(ValueTypeEnumSchema),
      }),
    ),
  deleteMetafieldsId: oc
    .route({
      method: 'DELETE',
      path: '/metafields/{id}/',
      tags: ['metafields'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchMetafieldsId: oc
    .route({ method: 'PATCH', path: '/metafields/{id}/', tags: ['metafields'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        choices: v.optional(v.nullable(v.array(v.pipe(v.string(), v.maxCodePoints(100))))),
        choices_url: v.optional(v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(200)))),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        field_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        is_editable: v.optional(v.pipe(v.boolean(), v.description('Editable by manager'))),
        is_editable_assignee: v.optional(
          v.pipe(v.boolean(), v.description('Editable by assignee')),
        ),
        is_persistent: v.optional(
          v.pipe(v.boolean(), v.description('Metadata, that will be copied to on recurrence.')),
        ),
        is_required: v.optional(v.boolean()),
        is_searchable: v.optional(v.boolean()),
        key: v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20))),
        label: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        namespace: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/[a-z0-9]+$/), v.maxCodePoints(20)), 'gsmtasks'),
        ),
        ordering: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
        ),
        show_in_detail_view: v.optional(v.boolean()),
        show_in_list_view: v.optional(v.boolean()),
        show_in_mobile_app: v.optional(v.boolean()),
        show_in_pod: v.optional(v.boolean()),
        show_when_task_type_assignment: v.optional(v.boolean()),
        show_when_task_type_drop_off: v.optional(v.boolean()),
        show_when_task_type_pick_up: v.optional(v.boolean()),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        value_type: v.optional(ValueTypeEnumSchema),
      }),
    ),
  getNotificationTemplates: oc
    .route({ method: 'GET', path: '/notification_templates/', tags: ['notification_templates'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        event: v.optional(
          v.picklist([
            'create',
            'assign',
            'unassign',
            'reject',
            'accept',
            'unaccept',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
            'updated',
          ]),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        is_active: v.optional(v.string()),
        name: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        recipient: v.optional(v.picklist(['account', 'assignee', 'orderer', 'contact', 'client'])),
        search: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        via_app: v.optional(v.string()),
        via_email: v.optional(v.string()),
        via_sms: v.optional(v.string()),
      }),
    ),
  postNotificationTemplates: oc
    .route({
      method: 'POST',
      path: '/notification_templates/',
      tags: ['notification_templates'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        email_reply_to: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        event: v.optional(v.union([EventEnumSchema, BlankEnumSchema])),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.optional(v.boolean()),
        message: v.string(),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        phones: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        recipient: v.optional(
          v.nullable(v.union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        scheduled_time_change: v.optional(v.boolean()),
        state: v.optional(v.union([TaskStateEnumSchema, BlankEnumSchema])),
        task_category: v.optional(
          v.nullable(v.union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        via_app: v.optional(v.boolean()),
        via_email: v.optional(v.boolean()),
        via_sms: v.optional(v.boolean()),
      }),
    ),
  getNotificationTemplatesId: oc
    .route({
      method: 'GET',
      path: '/notification_templates/{id}/',
      tags: ['notification_templates'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putNotificationTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/notification_templates/{id}/',
      tags: ['notification_templates'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        email_reply_to: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        event: v.optional(v.union([EventEnumSchema, BlankEnumSchema])),
        is_active: v.optional(v.boolean()),
        message: v.string(),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        phones: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        recipient: v.optional(
          v.nullable(v.union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        scheduled_time_change: v.optional(v.boolean()),
        state: v.optional(v.union([TaskStateEnumSchema, BlankEnumSchema])),
        task_category: v.optional(
          v.nullable(v.union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        via_app: v.optional(v.boolean()),
        via_email: v.optional(v.boolean()),
        via_sms: v.optional(v.boolean()),
      }),
    ),
  deleteNotificationTemplatesId: oc
    .route({
      method: 'DELETE',
      path: '/notification_templates/{id}/',
      tags: ['notification_templates'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchNotificationTemplatesId: oc
    .route({
      method: 'PATCH',
      path: '/notification_templates/{id}/',
      tags: ['notification_templates'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        email_reply_to: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        emails: v.optional(v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254)))),
        event: v.optional(v.union([EventEnumSchema, BlankEnumSchema])),
        is_active: v.optional(v.boolean()),
        message: v.optional(v.string()),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        phones: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        recipient: v.optional(
          v.nullable(v.union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        scheduled_time_change: v.optional(v.boolean()),
        state: v.optional(v.union([TaskStateEnumSchema, BlankEnumSchema])),
        task_category: v.optional(
          v.nullable(v.union([TaskCategoryEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        via_app: v.optional(v.boolean()),
        via_email: v.optional(v.boolean()),
        via_sms: v.optional(v.boolean()),
      }),
    ),
  postNotificationTemplatesIdRender: oc
    .route({
      method: 'POST',
      path: '/notification_templates/{id}/render/',
      tags: ['notification_templates'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        task: v.pipe(v.string(), v.url()),
      }),
    ),
  getNotifications: oc
    .route({ method: 'GET', path: '/notifications/', tags: ['notifications'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        event: v.optional(
          v.picklist([
            'create',
            'assign',
            'unassign',
            'reject',
            'accept',
            'unaccept',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
            'updated',
          ]),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        recipient: v.optional(v.picklist(['account', 'assignee', 'orderer', 'contact', 'client'])),
        search: v.optional(v.string()),
        sent_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sent_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sent_at__gt: v.optional(v.string()),
        sent_at__gt_or_isnull: v.optional(v.string()),
        sent_at__gte: v.optional(v.string()),
        sent_at__gte_or_isnull: v.optional(v.string()),
        sent_at__lt: v.optional(v.string()),
        sent_at__lt_or_isnull: v.optional(v.string()),
        sent_at__lte: v.optional(v.string()),
        sent_at__lte_or_isnull: v.optional(v.string()),
        task: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        via_app: v.optional(v.string()),
        via_email: v.optional(v.string()),
        via_sms: v.optional(v.string()),
      }),
    ),
  postNotifications: oc
    .route({ method: 'POST', path: '/notifications/', tags: ['notifications'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        add_tracking_link: v.optional(v.boolean()),
        assignee_proximity: v.optional(
          v.nullable(v.union([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        emails: v.optional(v.nullable(v.array(v.pipe(v.string(), v.email())))),
        event: v.optional(v.nullable(v.union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        message: v.optional(v.string()),
        method: v.pipe(MethodEnumSchema, v.metadata({ readOnly: true })),
        phones: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        recipient: v.optional(
          v.nullable(v.union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        sent_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        sms_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        state: v.optional(
          v.nullable(v.union([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        task: v.pipe(v.string(), v.url()),
        template: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        via_app: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        via_email: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        via_sms: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      }),
    ),
  getNotificationsId: oc
    .route({ method: 'GET', path: '/notifications/{id}/', tags: ['notifications'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getOrders: oc.route({ method: 'GET', path: '/orders/', tags: ['orders'] }).input(
    v.object({
      account: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      external_id: v.optional(v.string()),
      id: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      reference: v.optional(v.string()),
      search: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postOrders: oc
    .route({ method: 'POST', path: '/orders/', tags: ['orders'], successStatus: 201 })
    .input(OrderSerializerV2Schema),
  getOrdersId: oc
    .route({ method: 'GET', path: '/orders/{id}/', tags: ['orders'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putOrdersId: oc
    .route({ method: 'PUT', path: '/orders/{id}/', tags: ['orders'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.pipe(v.string(), v.url()),
        auto_assign: v.optional(v.boolean()),
        client: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        description: v.optional(v.string()),
        documents: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        orderer: v.optional(NestedContactSchema),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        tasks: v.optional(v.array(v.pipe(v.string(), v.url()))),
        tasks_data: v.optional(
          v.pipe(v.array(TaskSerializerV2Schema), v.metadata({ writeOnly: true })),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  patchOrdersId: oc
    .route({ method: 'PATCH', path: '/orders/{id}/', tags: ['orders'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.optional(v.pipe(v.string(), v.url())),
        auto_assign: v.optional(v.boolean()),
        client: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        description: v.optional(v.string()),
        documents: v.optional(
          v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        orderer: v.optional(NestedContactSchema),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        tasks: v.optional(v.array(v.pipe(v.string(), v.url()))),
        tasks_data: v.optional(
          v.pipe(v.array(TaskSerializerV2Schema), v.metadata({ writeOnly: true })),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  postPasswordChange: oc
    .route({
      method: 'POST',
      path: '/password_change/',
      tags: ['password_change'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        new_password1: v.string(),
        new_password2: v.string(),
        old_password: v.string(),
      }),
    ),
  postPasswordReset: oc
    .route({
      method: 'POST',
      path: '/password_reset/',
      tags: ['password_reset'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        email: v.pipe(v.string(), v.email()),
      }),
    ),
  postPasswordResetConfirm: oc
    .route({
      method: 'POST',
      path: '/password_reset_confirm/',
      tags: ['password_reset_confirm'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        new_password1: v.string(),
        new_password2: v.string(),
        token: v.string(),
        uidb64: v.string(),
      }),
    ),
  getPushNotifications: oc
    .route({ method: 'GET', path: '/push_notifications/', tags: ['push_notifications'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        event: v.optional(
          v.picklist([
            'create',
            'assign',
            'unassign',
            'reject',
            'accept',
            'unaccept',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
            'updated',
          ]),
        ),
        event__in: v.optional(v.string()),
        external_id: v.optional(v.string()),
        external_id__icontains: v.optional(v.string()),
        failed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        failed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        failed_at__gt: v.optional(v.string()),
        failed_at__gt_or_isnull: v.optional(v.string()),
        failed_at__gte: v.optional(v.string()),
        failed_at__gte_or_isnull: v.optional(v.string()),
        failed_at__lt: v.optional(v.string()),
        failed_at__lt_or_isnull: v.optional(v.string()),
        failed_at__lte: v.optional(v.string()),
        failed_at__lte_or_isnull: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.optional(v.string()),
        message: v.optional(v.string()),
        message__icontains: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pending_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        pending_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        pending_at__gt: v.optional(v.string()),
        pending_at__gt_or_isnull: v.optional(v.string()),
        pending_at__gte: v.optional(v.string()),
        pending_at__gte_or_isnull: v.optional(v.string()),
        pending_at__lt: v.optional(v.string()),
        pending_at__lt_or_isnull: v.optional(v.string()),
        pending_at__lte: v.optional(v.string()),
        pending_at__lte_or_isnull: v.optional(v.string()),
        search: v.optional(v.string()),
        state: v.optional(v.picklist(['queued', 'pending', 'failed', 'sent'])),
        state__in: v.optional(v.string()),
        subject: v.optional(v.string()),
        subject__icontains: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  postPushNotifications: oc
    .route({
      method: 'POST',
      path: '/push_notifications/',
      tags: ['push_notifications'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        error: v.optional(v.nullable(v.string())),
        event: v.optional(v.nullable(v.union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]))),
        external_id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        message: v.string(),
        notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        pending_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        recipient: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        sent_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(PushNotificationStateEnumSchema, v.metadata({ readOnly: true })),
        subject: v.optional(v.string()),
        task: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getPushNotificationsId: oc
    .route({ method: 'GET', path: '/push_notifications/{id}/', tags: ['push_notifications'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putPushNotificationsId: oc
    .route({ method: 'PUT', path: '/push_notifications/{id}/', tags: ['push_notifications'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        error: v.optional(v.nullable(v.string())),
        event: v.optional(v.nullable(v.union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]))),
        external_id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        message: v.string(),
        notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        pending_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        recipient: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        sent_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(PushNotificationStateEnumSchema, v.metadata({ readOnly: true })),
        subject: v.optional(v.string()),
        task: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  deletePushNotificationsId: oc
    .route({
      method: 'DELETE',
      path: '/push_notifications/{id}/',
      tags: ['push_notifications'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchPushNotificationsId: oc
    .route({ method: 'PATCH', path: '/push_notifications/{id}/', tags: ['push_notifications'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        error: v.optional(v.nullable(v.string())),
        event: v.optional(v.nullable(v.union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]))),
        external_id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        failed_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        message: v.optional(v.string()),
        notification: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        pending_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        recipient: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        sent_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(v.pipe(PushNotificationStateEnumSchema, v.metadata({ readOnly: true }))),
        subject: v.optional(v.string()),
        task: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  postPushNotificationsIdResend: oc
    .route({
      method: 'POST',
      path: '/push_notifications/{id}/resend/',
      tags: ['push_notifications'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        error: v.optional(v.nullable(v.string())),
        event: v.optional(v.nullable(v.union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]))),
        external_id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        message: v.string(),
        notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        pending_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        recipient: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        sent_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(PushNotificationStateEnumSchema, v.metadata({ readOnly: true })),
        subject: v.optional(v.string()),
        task: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getRecurrences: oc.route({ method: 'GET', path: '/recurrences/', tags: ['recurrences'] }).input(
    v.object({
      account: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      account__in: v.optional(v.string()),
      assign_worker: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      assignee: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      assignee__in: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      created_by: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      created_by__in: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      is_active: v.optional(v.string()),
      last_errored_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      last_errored_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      last_errored_at__gt: v.optional(v.string()),
      last_errored_at__gt_or_isnull: v.optional(v.string()),
      last_errored_at__gte: v.optional(v.string()),
      last_errored_at__gte_or_isnull: v.optional(v.string()),
      last_errored_at__lt: v.optional(v.string()),
      last_errored_at__lt_or_isnull: v.optional(v.string()),
      last_errored_at__lte: v.optional(v.string()),
      last_errored_at__lte_or_isnull: v.optional(v.string()),
      last_recurred_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      last_recurred_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      last_recurred_at__gt: v.optional(v.string()),
      last_recurred_at__gt_or_isnull: v.optional(v.string()),
      last_recurred_at__gte: v.optional(v.string()),
      last_recurred_at__gte_or_isnull: v.optional(v.string()),
      last_recurred_at__lt: v.optional(v.string()),
      last_recurred_at__lt_or_isnull: v.optional(v.string()),
      last_recurred_at__lte: v.optional(v.string()),
      last_recurred_at__lte_or_isnull: v.optional(v.string()),
      last_scheduled_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      last_scheduled_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      last_scheduled_at__gt: v.optional(v.string()),
      last_scheduled_at__gt_or_isnull: v.optional(v.string()),
      last_scheduled_at__gte: v.optional(v.string()),
      last_scheduled_at__gte_or_isnull: v.optional(v.string()),
      last_scheduled_at__lt: v.optional(v.string()),
      last_scheduled_at__lt_or_isnull: v.optional(v.string()),
      last_scheduled_at__lte: v.optional(v.string()),
      last_scheduled_at__lte_or_isnull: v.optional(v.string()),
      next_scheduled_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      next_scheduled_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      next_scheduled_at__gt: v.optional(v.string()),
      next_scheduled_at__gt_or_isnull: v.optional(v.string()),
      next_scheduled_at__gte: v.optional(v.string()),
      next_scheduled_at__gte_or_isnull: v.optional(v.string()),
      next_scheduled_at__lt: v.optional(v.string()),
      next_scheduled_at__lt_or_isnull: v.optional(v.string()),
      next_scheduled_at__lte: v.optional(v.string()),
      next_scheduled_at__lte_or_isnull: v.optional(v.string()),
      order: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      tasks_data__address__formatted_address__exact: v.optional(v.string()),
      tasks_data__address__formatted_address__icontains: v.optional(v.string()),
      tasks_data__address__formatted_address__in: v.optional(v.string()),
      tasks_data__category__exact: v.optional(v.string()),
      tasks_data__category__in: v.optional(v.string()),
      tasks_data__contact__company__exact: v.optional(v.string()),
      tasks_data__contact__company__icontains: v.optional(v.string()),
      tasks_data__contact__company__in: v.optional(v.string()),
      tasks_data__contact__emails__contains: v.optional(v.string()),
      tasks_data__contact__emails__isnull: v.optional(v.string()),
      tasks_data__contact__name__exact: v.optional(v.string()),
      tasks_data__contact__name__icontains: v.optional(v.string()),
      tasks_data__contact__name__in: v.optional(v.string()),
      tasks_data__contact__notes__exact: v.optional(v.string()),
      tasks_data__contact__notes__icontains: v.optional(v.string()),
      tasks_data__contact__phones__contains: v.optional(v.string()),
      tasks_data__contact__phones__isnull: v.optional(v.string()),
      tasks_data__description__icontains: v.optional(v.string()),
      tasks_data__state__exact: v.optional(v.string()),
      tasks_data__state__in: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postRecurrences: oc
    .route({ method: 'POST', path: '/recurrences/', tags: ['recurrences'], successStatus: 201 })
    .input(RecurrenceSchema),
  getRecurrencesId: oc
    .route({ method: 'GET', path: '/recurrences/{id}/', tags: ['recurrences'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putRecurrencesId: oc
    .route({ method: 'PUT', path: '/recurrences/{id}/', tags: ['recurrences'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.pipe(v.string(), v.url()),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        is_active: v.optional(v.optional(v.boolean(), true)),
        last_recurred_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        last_scheduled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        next_scheduled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        order: v.pipe(v.string(), v.url()),
        rrule: v.string(),
        tasks_data: v.optional(v.record(v.string(), v.any())),
        timezone: v.optional(TimezoneEnumSchema),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  patchRecurrencesId: oc
    .route({ method: 'PATCH', path: '/recurrences/{id}/', tags: ['recurrences'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.optional(v.pipe(v.string(), v.url())),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_by: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        is_active: v.optional(v.optional(v.boolean(), true)),
        last_recurred_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        last_scheduled_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        next_scheduled_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        order: v.optional(v.pipe(v.string(), v.url())),
        rrule: v.optional(v.string()),
        tasks_data: v.optional(v.record(v.string(), v.any())),
        timezone: v.optional(TimezoneEnumSchema),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  postRegister: oc
    .route({ method: 'POST', path: '/register/', tags: ['register'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: RegistrationAccountSchema,
        token: v.pipe(v.string(), v.metadata({ readOnly: true })),
        user: RegistrationUserSchema,
      }),
    ),
  getReportsTasksStatesCount: oc
    .route({ method: 'GET', path: '/reports/tasks/states_count/', tags: ['reports'] })
    .input(
      v.object({
        account: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        assignee__in: v.optional(v.string()),
        date_from: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        date_until: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        timezone: v.optional(
          v.picklist([
            'Africa/Abidjan',
            'Africa/Accra',
            'Africa/Addis_Ababa',
            'Africa/Algiers',
            'Africa/Asmara',
            'Africa/Bamako',
            'Africa/Bangui',
            'Africa/Banjul',
            'Africa/Bissau',
            'Africa/Blantyre',
            'Africa/Brazzaville',
            'Africa/Bujumbura',
            'Africa/Cairo',
            'Africa/Casablanca',
            'Africa/Ceuta',
            'Africa/Conakry',
            'Africa/Dakar',
            'Africa/Dar_es_Salaam',
            'Africa/Djibouti',
            'Africa/Douala',
            'Africa/El_Aaiun',
            'Africa/Freetown',
            'Africa/Gaborone',
            'Africa/Harare',
            'Africa/Johannesburg',
            'Africa/Juba',
            'Africa/Kampala',
            'Africa/Khartoum',
            'Africa/Kigali',
            'Africa/Kinshasa',
            'Africa/Lagos',
            'Africa/Libreville',
            'Africa/Lome',
            'Africa/Luanda',
            'Africa/Lubumbashi',
            'Africa/Lusaka',
            'Africa/Malabo',
            'Africa/Maputo',
            'Africa/Maseru',
            'Africa/Mbabane',
            'Africa/Mogadishu',
            'Africa/Monrovia',
            'Africa/Nairobi',
            'Africa/Ndjamena',
            'Africa/Niamey',
            'Africa/Nouakchott',
            'Africa/Ouagadougou',
            'Africa/Porto-Novo',
            'Africa/Sao_Tome',
            'Africa/Tripoli',
            'Africa/Tunis',
            'Africa/Windhoek',
            'America/Adak',
            'America/Anchorage',
            'America/Anguilla',
            'America/Antigua',
            'America/Araguaina',
            'America/Argentina/Buenos_Aires',
            'America/Argentina/Catamarca',
            'America/Argentina/Cordoba',
            'America/Argentina/Jujuy',
            'America/Argentina/La_Rioja',
            'America/Argentina/Mendoza',
            'America/Argentina/Rio_Gallegos',
            'America/Argentina/Salta',
            'America/Argentina/San_Juan',
            'America/Argentina/San_Luis',
            'America/Argentina/Tucuman',
            'America/Argentina/Ushuaia',
            'America/Aruba',
            'America/Asuncion',
            'America/Atikokan',
            'America/Bahia',
            'America/Bahia_Banderas',
            'America/Barbados',
            'America/Belem',
            'America/Belize',
            'America/Blanc-Sablon',
            'America/Boa_Vista',
            'America/Bogota',
            'America/Boise',
            'America/Cambridge_Bay',
            'America/Campo_Grande',
            'America/Cancun',
            'America/Caracas',
            'America/Cayenne',
            'America/Cayman',
            'America/Chicago',
            'America/Chihuahua',
            'America/Costa_Rica',
            'America/Creston',
            'America/Cuiaba',
            'America/Curacao',
            'America/Danmarkshavn',
            'America/Dawson',
            'America/Dawson_Creek',
            'America/Denver',
            'America/Detroit',
            'America/Dominica',
            'America/Edmonton',
            'America/Eirunepe',
            'America/El_Salvador',
            'America/Fort_Nelson',
            'America/Fortaleza',
            'America/Glace_Bay',
            'America/Goose_Bay',
            'America/Grand_Turk',
            'America/Grenada',
            'America/Guadeloupe',
            'America/Guatemala',
            'America/Guayaquil',
            'America/Guyana',
            'America/Halifax',
            'America/Havana',
            'America/Hermosillo',
            'America/Indiana/Indianapolis',
            'America/Indiana/Knox',
            'America/Indiana/Marengo',
            'America/Indiana/Petersburg',
            'America/Indiana/Tell_City',
            'America/Indiana/Vevay',
            'America/Indiana/Vincennes',
            'America/Indiana/Winamac',
            'America/Inuvik',
            'America/Iqaluit',
            'America/Jamaica',
            'America/Juneau',
            'America/Kentucky/Louisville',
            'America/Kentucky/Monticello',
            'America/Kralendijk',
            'America/La_Paz',
            'America/Lima',
            'America/Los_Angeles',
            'America/Lower_Princes',
            'America/Maceio',
            'America/Managua',
            'America/Manaus',
            'America/Marigot',
            'America/Martinique',
            'America/Matamoros',
            'America/Mazatlan',
            'America/Menominee',
            'America/Merida',
            'America/Metlakatla',
            'America/Mexico_City',
            'America/Miquelon',
            'America/Moncton',
            'America/Monterrey',
            'America/Montevideo',
            'America/Montserrat',
            'America/Nassau',
            'America/New_York',
            'America/Nipigon',
            'America/Nome',
            'America/Noronha',
            'America/North_Dakota/Beulah',
            'America/North_Dakota/Center',
            'America/North_Dakota/New_Salem',
            'America/Nuuk',
            'America/Ojinaga',
            'America/Panama',
            'America/Pangnirtung',
            'America/Paramaribo',
            'America/Phoenix',
            'America/Port-au-Prince',
            'America/Port_of_Spain',
            'America/Porto_Velho',
            'America/Puerto_Rico',
            'America/Punta_Arenas',
            'America/Rainy_River',
            'America/Rankin_Inlet',
            'America/Recife',
            'America/Regina',
            'America/Resolute',
            'America/Rio_Branco',
            'America/Santarem',
            'America/Santiago',
            'America/Santo_Domingo',
            'America/Sao_Paulo',
            'America/Scoresbysund',
            'America/Sitka',
            'America/St_Barthelemy',
            'America/St_Johns',
            'America/St_Kitts',
            'America/St_Lucia',
            'America/St_Thomas',
            'America/St_Vincent',
            'America/Swift_Current',
            'America/Tegucigalpa',
            'America/Thule',
            'America/Thunder_Bay',
            'America/Tijuana',
            'America/Toronto',
            'America/Tortola',
            'America/Vancouver',
            'America/Whitehorse',
            'America/Winnipeg',
            'America/Yakutat',
            'America/Yellowknife',
            'Antarctica/Casey',
            'Antarctica/Davis',
            'Antarctica/DumontDUrville',
            'Antarctica/Macquarie',
            'Antarctica/Mawson',
            'Antarctica/McMurdo',
            'Antarctica/Palmer',
            'Antarctica/Rothera',
            'Antarctica/Syowa',
            'Antarctica/Troll',
            'Antarctica/Vostok',
            'Arctic/Longyearbyen',
            'Asia/Aden',
            'Asia/Almaty',
            'Asia/Amman',
            'Asia/Anadyr',
            'Asia/Aqtau',
            'Asia/Aqtobe',
            'Asia/Ashgabat',
            'Asia/Atyrau',
            'Asia/Baghdad',
            'Asia/Bahrain',
            'Asia/Baku',
            'Asia/Bangkok',
            'Asia/Barnaul',
            'Asia/Beirut',
            'Asia/Bishkek',
            'Asia/Brunei',
            'Asia/Chita',
            'Asia/Choibalsan',
            'Asia/Colombo',
            'Asia/Damascus',
            'Asia/Dhaka',
            'Asia/Dili',
            'Asia/Dubai',
            'Asia/Dushanbe',
            'Asia/Famagusta',
            'Asia/Gaza',
            'Asia/Hebron',
            'Asia/Ho_Chi_Minh',
            'Asia/Hong_Kong',
            'Asia/Hovd',
            'Asia/Irkutsk',
            'Asia/Jakarta',
            'Asia/Jayapura',
            'Asia/Jerusalem',
            'Asia/Kabul',
            'Asia/Kamchatka',
            'Asia/Karachi',
            'Asia/Kathmandu',
            'Asia/Khandyga',
            'Asia/Kolkata',
            'Asia/Krasnoyarsk',
            'Asia/Kuala_Lumpur',
            'Asia/Kuching',
            'Asia/Kuwait',
            'Asia/Macau',
            'Asia/Magadan',
            'Asia/Makassar',
            'Asia/Manila',
            'Asia/Muscat',
            'Asia/Nicosia',
            'Asia/Novokuznetsk',
            'Asia/Novosibirsk',
            'Asia/Omsk',
            'Asia/Oral',
            'Asia/Phnom_Penh',
            'Asia/Pontianak',
            'Asia/Pyongyang',
            'Asia/Qatar',
            'Asia/Qostanay',
            'Asia/Qyzylorda',
            'Asia/Riyadh',
            'Asia/Sakhalin',
            'Asia/Samarkand',
            'Asia/Seoul',
            'Asia/Shanghai',
            'Asia/Singapore',
            'Asia/Srednekolymsk',
            'Asia/Taipei',
            'Asia/Tashkent',
            'Asia/Tbilisi',
            'Asia/Tehran',
            'Asia/Thimphu',
            'Asia/Tokyo',
            'Asia/Tomsk',
            'Asia/Ulaanbaatar',
            'Asia/Urumqi',
            'Asia/Ust-Nera',
            'Asia/Vientiane',
            'Asia/Vladivostok',
            'Asia/Yakutsk',
            'Asia/Yangon',
            'Asia/Yekaterinburg',
            'Asia/Yerevan',
            'Atlantic/Azores',
            'Atlantic/Bermuda',
            'Atlantic/Canary',
            'Atlantic/Cape_Verde',
            'Atlantic/Faroe',
            'Atlantic/Madeira',
            'Atlantic/Reykjavik',
            'Atlantic/South_Georgia',
            'Atlantic/St_Helena',
            'Atlantic/Stanley',
            'Australia/Adelaide',
            'Australia/Brisbane',
            'Australia/Broken_Hill',
            'Australia/Darwin',
            'Australia/Eucla',
            'Australia/Hobart',
            'Australia/Lindeman',
            'Australia/Lord_Howe',
            'Australia/Melbourne',
            'Australia/Perth',
            'Australia/Sydney',
            'Canada/Atlantic',
            'Canada/Central',
            'Canada/Eastern',
            'Canada/Mountain',
            'Canada/Newfoundland',
            'Canada/Pacific',
            'Europe/Amsterdam',
            'Europe/Andorra',
            'Europe/Astrakhan',
            'Europe/Athens',
            'Europe/Belgrade',
            'Europe/Berlin',
            'Europe/Bratislava',
            'Europe/Brussels',
            'Europe/Bucharest',
            'Europe/Budapest',
            'Europe/Busingen',
            'Europe/Chisinau',
            'Europe/Copenhagen',
            'Europe/Dublin',
            'Europe/Gibraltar',
            'Europe/Guernsey',
            'Europe/Helsinki',
            'Europe/Isle_of_Man',
            'Europe/Istanbul',
            'Europe/Jersey',
            'Europe/Kaliningrad',
            'Europe/Kiev',
            'Europe/Kirov',
            'Europe/Lisbon',
            'Europe/Ljubljana',
            'Europe/London',
            'Europe/Luxembourg',
            'Europe/Madrid',
            'Europe/Malta',
            'Europe/Mariehamn',
            'Europe/Minsk',
            'Europe/Monaco',
            'Europe/Moscow',
            'Europe/Oslo',
            'Europe/Paris',
            'Europe/Podgorica',
            'Europe/Prague',
            'Europe/Riga',
            'Europe/Rome',
            'Europe/Samara',
            'Europe/San_Marino',
            'Europe/Sarajevo',
            'Europe/Saratov',
            'Europe/Simferopol',
            'Europe/Skopje',
            'Europe/Sofia',
            'Europe/Stockholm',
            'Europe/Tallinn',
            'Europe/Tirane',
            'Europe/Ulyanovsk',
            'Europe/Uzhgorod',
            'Europe/Vaduz',
            'Europe/Vatican',
            'Europe/Vienna',
            'Europe/Vilnius',
            'Europe/Volgograd',
            'Europe/Warsaw',
            'Europe/Zagreb',
            'Europe/Zaporozhye',
            'Europe/Zurich',
            'GMT',
            'Indian/Antananarivo',
            'Indian/Chagos',
            'Indian/Christmas',
            'Indian/Cocos',
            'Indian/Comoro',
            'Indian/Kerguelen',
            'Indian/Mahe',
            'Indian/Maldives',
            'Indian/Mauritius',
            'Indian/Mayotte',
            'Indian/Reunion',
            'Pacific/Apia',
            'Pacific/Auckland',
            'Pacific/Bougainville',
            'Pacific/Chatham',
            'Pacific/Chuuk',
            'Pacific/Easter',
            'Pacific/Efate',
            'Pacific/Fakaofo',
            'Pacific/Fiji',
            'Pacific/Funafuti',
            'Pacific/Galapagos',
            'Pacific/Gambier',
            'Pacific/Guadalcanal',
            'Pacific/Guam',
            'Pacific/Honolulu',
            'Pacific/Kanton',
            'Pacific/Kiritimati',
            'Pacific/Kosrae',
            'Pacific/Kwajalein',
            'Pacific/Majuro',
            'Pacific/Marquesas',
            'Pacific/Midway',
            'Pacific/Nauru',
            'Pacific/Niue',
            'Pacific/Norfolk',
            'Pacific/Noumea',
            'Pacific/Pago_Pago',
            'Pacific/Palau',
            'Pacific/Pitcairn',
            'Pacific/Pohnpei',
            'Pacific/Port_Moresby',
            'Pacific/Rarotonga',
            'Pacific/Saipan',
            'Pacific/Tahiti',
            'Pacific/Tarawa',
            'Pacific/Tongatapu',
            'Pacific/Wake',
            'Pacific/Wallis',
            'US/Alaska',
            'US/Arizona',
            'US/Central',
            'US/Eastern',
            'US/Hawaii',
            'US/Mountain',
            'US/Pacific',
            'UTC',
          ]),
        ),
      }),
    ),
  getReviews: oc.route({ method: 'GET', path: '/reviews/', tags: ['reviews'] }).input(
    v.object({
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      tracker: v.optional(v.string()),
    }),
  ),
  postReviews: oc
    .route({ method: 'POST', path: '/reviews/', tags: ['reviews'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        comment: v.optional(v.string()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        last_assignee: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        last_task: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        rating: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
        tracker: v.pipe(v.string(), v.url()),
      }),
    ),
  getReviewsId: oc
    .route({ method: 'GET', path: '/reviews/{id}/', tags: ['reviews'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getRouteOptimizations: oc
    .route({ method: 'GET', path: '/route_optimizations/', tags: ['route_optimizations'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        assignees__id__in: v.optional(v.string()),
        commited_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        commited_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        commited_at__gt: v.optional(v.string()),
        commited_at__gt_or_isnull: v.optional(v.string()),
        commited_at__gte: v.optional(v.string()),
        commited_at__gte_or_isnull: v.optional(v.string()),
        commited_at__lt: v.optional(v.string()),
        commited_at__lt_or_isnull: v.optional(v.string()),
        commited_at__lte: v.optional(v.string()),
        commited_at__lte_or_isnull: v.optional(v.string()),
        completed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__gt: v.optional(v.string()),
        completed_at__gt_or_isnull: v.optional(v.string()),
        completed_at__gte: v.optional(v.string()),
        completed_at__gte_or_isnull: v.optional(v.string()),
        completed_at__lt: v.optional(v.string()),
        completed_at__lt_or_isnull: v.optional(v.string()),
        completed_at__lte: v.optional(v.string()),
        completed_at__lte_or_isnull: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        failed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        failed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        failed_at__gt: v.optional(v.string()),
        failed_at__gt_or_isnull: v.optional(v.string()),
        failed_at__gte: v.optional(v.string()),
        failed_at__gte_or_isnull: v.optional(v.string()),
        failed_at__lt: v.optional(v.string()),
        failed_at__lt_or_isnull: v.optional(v.string()),
        failed_at__lte: v.optional(v.string()),
        failed_at__lte_or_isnull: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.optional(v.string()),
        objective: v.optional(v.picklist(['vehicles', 'transport_time', 'completion_time'])),
        objective__in: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ready_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ready_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        ready_at__gt: v.optional(v.string()),
        ready_at__gt_or_isnull: v.optional(v.string()),
        ready_at__gte: v.optional(v.string()),
        ready_at__gte_or_isnull: v.optional(v.string()),
        ready_at__lt: v.optional(v.string()),
        ready_at__lt_or_isnull: v.optional(v.string()),
        ready_at__lte: v.optional(v.string()),
        ready_at__lte_or_isnull: v.optional(v.string()),
        scheduled_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduled_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduled_at__gt: v.optional(v.string()),
        scheduled_at__gt_or_isnull: v.optional(v.string()),
        scheduled_at__gte: v.optional(v.string()),
        scheduled_at__gte_or_isnull: v.optional(v.string()),
        scheduled_at__lt: v.optional(v.string()),
        scheduled_at__lt_or_isnull: v.optional(v.string()),
        scheduled_at__lte: v.optional(v.string()),
        scheduled_at__lte_or_isnull: v.optional(v.string()),
        started_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        started_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        started_at__gt: v.optional(v.string()),
        started_at__gt_or_isnull: v.optional(v.string()),
        started_at__gte: v.optional(v.string()),
        started_at__gte_or_isnull: v.optional(v.string()),
        started_at__lt: v.optional(v.string()),
        started_at__lt_or_isnull: v.optional(v.string()),
        started_at__lte: v.optional(v.string()),
        started_at__lte_or_isnull: v.optional(v.string()),
        state: v.optional(
          v.picklist(['pending', 'started', 'ready', 'completed', 'over_quota', 'failed']),
        ),
        state__in: v.optional(v.string()),
        total_distance__gt: v.optional(v.string()),
        total_distance__gte: v.optional(v.string()),
        total_distance__lt: v.optional(v.string()),
        total_distance__lte: v.optional(v.string()),
        total_duration__gt: v.optional(v.string()),
        total_duration__gte: v.optional(v.string()),
        total_duration__lt: v.optional(v.string()),
        total_duration__lte: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  postRouteOptimizations: oc
    .route({
      method: 'POST',
      path: '/route_optimizations/',
      tags: ['route_optimizations'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        account: v.pipe(v.string(), v.url()),
        assignees: v.array(v.pipe(v.string(), v.url())),
        commit: v.optional(v.boolean()),
        commited_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.optional(v.pipe(v.string(), v.url())),
        end_location: v.optional(v.nullable(LocationSchema)),
        errors: v.pipe(v.string(), v.metadata({ readOnly: true })),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        objective: v.optional(v.nullable(v.union([ObjectiveEnumSchema, NullEnumSchema]))),
        ready_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        scheduled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        start_location: v.optional(v.nullable(LocationSchema)),
        start_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        started_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(RouteOptimizationSerializerV2StateEnumSchema, v.metadata({ readOnly: true })),
        tasks: v.array(v.pipe(v.string(), v.url())),
        total_distance: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        total_duration: v.pipe(v.object({}), v.metadata({ readOnly: true })),
        unassign_not_optimal: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getRouteOptimizationsId: oc
    .route({ method: 'GET', path: '/route_optimizations/{id}/', tags: ['route_optimizations'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  postRouteOptimizationsIdCommit: oc
    .route({
      method: 'POST',
      path: '/route_optimizations/{id}/commit/',
      tags: ['route_optimizations'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        account: v.pipe(v.string(), v.url()),
        assignees: v.array(v.pipe(v.string(), v.url())),
        commit: v.optional(v.boolean()),
        commited_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.optional(v.pipe(v.string(), v.url())),
        end_location: v.optional(v.nullable(LocationSchema)),
        errors: v.pipe(v.string(), v.metadata({ readOnly: true })),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        objective: v.optional(v.nullable(v.union([ObjectiveEnumSchema, NullEnumSchema]))),
        ready_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        scheduled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        start_location: v.optional(v.nullable(LocationSchema)),
        start_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        started_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(RouteOptimizationSerializerV2StateEnumSchema, v.metadata({ readOnly: true })),
        tasks: v.array(v.pipe(v.string(), v.url())),
        total_distance: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        total_duration: v.pipe(v.object({}), v.metadata({ readOnly: true })),
        unassign_not_optimal: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getRouteOptimizationsIdResults: oc
    .route({
      method: 'GET',
      path: '/route_optimizations/{id}/results/',
      tags: ['route_optimizations'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  getRouteOptimizationsIdRoutes: oc
    .route({
      method: 'GET',
      path: '/route_optimizations/{id}/routes/',
      tags: ['route_optimizations'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  postRouteOptimizationsIdRoutes: oc
    .route({
      method: 'POST',
      path: '/route_optimizations/{id}/routes/',
      tags: ['route_optimizations'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        account: v.pipe(v.string(), v.url()),
        assignees: v.array(v.pipe(v.string(), v.url())),
        commit: v.optional(v.boolean()),
        commited_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.optional(v.pipe(v.string(), v.url())),
        end_location: v.optional(v.nullable(LocationSchema)),
        errors: v.pipe(v.string(), v.metadata({ readOnly: true })),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        objective: v.optional(v.nullable(v.union([ObjectiveEnumSchema, NullEnumSchema]))),
        ready_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        scheduled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        start_location: v.optional(v.nullable(LocationSchema)),
        start_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        started_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(RouteOptimizationSerializerV2StateEnumSchema, v.metadata({ readOnly: true })),
        tasks: v.array(v.pipe(v.string(), v.url())),
        total_distance: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        total_duration: v.pipe(v.object({}), v.metadata({ readOnly: true })),
        unassign_not_optimal: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  postRouteOptimizationsIdSchedule: oc
    .route({
      method: 'POST',
      path: '/route_optimizations/{id}/schedule/',
      tags: ['route_optimizations'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        account: v.pipe(v.string(), v.url()),
        assignees: v.array(v.pipe(v.string(), v.url())),
        commit: v.optional(v.boolean()),
        commited_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.optional(v.pipe(v.string(), v.url())),
        end_location: v.optional(v.nullable(LocationSchema)),
        errors: v.pipe(v.string(), v.metadata({ readOnly: true })),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        objective: v.optional(v.nullable(v.union([ObjectiveEnumSchema, NullEnumSchema]))),
        ready_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        scheduled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        start_location: v.optional(v.nullable(LocationSchema)),
        start_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        started_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(RouteOptimizationSerializerV2StateEnumSchema, v.metadata({ readOnly: true })),
        tasks: v.array(v.pipe(v.string(), v.url())),
        total_distance: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        total_duration: v.pipe(v.object({}), v.metadata({ readOnly: true })),
        unassign_not_optimal: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getRoutes: oc.route({ method: 'GET', path: '/routes/', tags: ['routes'] }).input(
    v.object({
      account: v.optional(v.string()),
      assignee: v.optional(v.string()),
      code: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postRoutes: oc
    .route({ method: 'POST', path: '/routes/', tags: ['routes'], successStatus: 201 })
    .input(RouteSchema),
  getRoutesId: oc
    .route({ method: 'GET', path: '/routes/{id}/', tags: ['routes'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  putRoutesId: oc
    .route({ method: 'PUT', path: '/routes/{id}/', tags: ['routes'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.pipe(v.string(), v.url()),
        assignee: v.optional(v.pipe(v.string(), v.url())),
        code: v.pipe(v.string(), v.maxCodePoints(100)),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        description: v.optional(v.string()),
        end_location: v.optional(v.nullable(LocationSchema)),
        end_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        start_location: v.optional(v.nullable(LocationSchema)),
        start_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  deleteRoutesId: oc
    .route({
      method: 'DELETE',
      path: '/routes/{id}/',
      tags: ['routes'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  patchRoutesId: oc
    .route({ method: 'PATCH', path: '/routes/{id}/', tags: ['routes'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.optional(v.pipe(v.string(), v.url())),
        assignee: v.optional(v.pipe(v.string(), v.url())),
        code: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.string()),
        end_location: v.optional(v.nullable(LocationSchema)),
        end_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        start_location: v.optional(v.nullable(LocationSchema)),
        start_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  getScenesDashboard: oc
    .route({ method: 'GET', path: '/scenes/dashboard/', tags: ['scenes'] })
    .input(
      v.object({
        account: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        account__in: v.optional(v.string()),
        address__apartment_number: v.optional(v.string()),
        address__apartment_number__icontains: v.optional(v.string()),
        address__apartment_number__in: v.optional(v.string()),
        address__apartment_number__iregex: v.optional(v.string()),
        address__apartment_number__istartswith: v.optional(v.string()),
        address__apartment_number__search: v.optional(v.string()),
        address__city: v.optional(v.string()),
        address__city__icontains: v.optional(v.string()),
        address__city__in: v.optional(v.string()),
        address__city__iregex: v.optional(v.string()),
        address__city__istartswith: v.optional(v.string()),
        address__city__search: v.optional(v.string()),
        address__country: v.optional(v.string()),
        address__country__icontains: v.optional(v.string()),
        address__country__in: v.optional(v.string()),
        address__country__iregex: v.optional(v.string()),
        address__country__istartswith: v.optional(v.string()),
        address__country__search: v.optional(v.string()),
        address__country_code: v.optional(v.string()),
        address__country_code__icontains: v.optional(v.string()),
        address__country_code__in: v.optional(v.string()),
        address__country_code__iregex: v.optional(v.string()),
        address__country_code__istartswith: v.optional(v.string()),
        address__country_code__search: v.optional(v.string()),
        address__formatted_address: v.optional(v.string()),
        address__formatted_address__icontains: v.optional(v.string()),
        address__formatted_address__in: v.optional(v.string()),
        address__formatted_address__iregex: v.optional(v.string()),
        address__formatted_address__istartswith: v.optional(v.string()),
        address__formatted_address__search: v.optional(v.string()),
        address__geocode_failed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocode_failed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocode_failed_at__gt: v.optional(v.string()),
        address__geocode_failed_at__gt_or_isnull: v.optional(v.string()),
        address__geocode_failed_at__gte: v.optional(v.string()),
        address__geocode_failed_at__gte_or_isnull: v.optional(v.string()),
        address__geocode_failed_at__lt: v.optional(v.string()),
        address__geocode_failed_at__lt_or_isnull: v.optional(v.string()),
        address__geocode_failed_at__lte: v.optional(v.string()),
        address__geocode_failed_at__lte_or_isnull: v.optional(v.string()),
        address__geocoded_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocoded_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocoded_at__gt: v.optional(v.string()),
        address__geocoded_at__gt_or_isnull: v.optional(v.string()),
        address__geocoded_at__gte: v.optional(v.string()),
        address__geocoded_at__gte_or_isnull: v.optional(v.string()),
        address__geocoded_at__lt: v.optional(v.string()),
        address__geocoded_at__lt_or_isnull: v.optional(v.string()),
        address__geocoded_at__lte: v.optional(v.string()),
        address__geocoded_at__lte_or_isnull: v.optional(v.string()),
        address__google_place_id: v.optional(v.string()),
        address__google_place_id__icontains: v.optional(v.string()),
        address__google_place_id__in: v.optional(v.string()),
        address__google_place_id__iregex: v.optional(v.string()),
        address__google_place_id__istartswith: v.optional(v.string()),
        address__google_place_id__search: v.optional(v.string()),
        address__house_number: v.optional(v.string()),
        address__house_number__icontains: v.optional(v.string()),
        address__house_number__in: v.optional(v.string()),
        address__house_number__iregex: v.optional(v.string()),
        address__house_number__istartswith: v.optional(v.string()),
        address__house_number__search: v.optional(v.string()),
        address__point_of_interest: v.optional(v.string()),
        address__point_of_interest__icontains: v.optional(v.string()),
        address__point_of_interest__in: v.optional(v.string()),
        address__point_of_interest__iregex: v.optional(v.string()),
        address__point_of_interest__istartswith: v.optional(v.string()),
        address__point_of_interest__search: v.optional(v.string()),
        address__postal_code: v.optional(v.string()),
        address__postal_code__icontains: v.optional(v.string()),
        address__postal_code__in: v.optional(v.string()),
        address__postal_code__iregex: v.optional(v.string()),
        address__postal_code__istartswith: v.optional(v.string()),
        address__postal_code__search: v.optional(v.string()),
        address__raw_address: v.optional(v.string()),
        address__raw_address__icontains: v.optional(v.string()),
        address__raw_address__in: v.optional(v.string()),
        address__raw_address__iregex: v.optional(v.string()),
        address__raw_address__istartswith: v.optional(v.string()),
        address__raw_address__search: v.optional(v.string()),
        address__state: v.optional(v.string()),
        address__state__icontains: v.optional(v.string()),
        address__state__in: v.optional(v.string()),
        address__state__iregex: v.optional(v.string()),
        address__state__istartswith: v.optional(v.string()),
        address__state__search: v.optional(v.string()),
        address__street: v.optional(v.string()),
        address__street__icontains: v.optional(v.string()),
        address__street__in: v.optional(v.string()),
        address__street__iregex: v.optional(v.string()),
        address__street__istartswith: v.optional(v.string()),
        address__street__search: v.optional(v.string()),
        address_data: v.optional(v.string()),
        address_id: v.optional(v.string()),
        address_id__in: v.optional(v.string()),
        address_id__isnull: v.optional(v.string()),
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        assignee__email: v.optional(v.string()),
        assignee__email__icontains: v.optional(v.string()),
        assignee__email__iregex: v.optional(v.string()),
        assignee__email__isnull: v.optional(v.string()),
        assignee__email__istartswith: v.optional(v.string()),
        assignee__email__search: v.optional(v.string()),
        assignee__first_name: v.optional(v.string()),
        assignee__first_name__icontains: v.optional(v.string()),
        assignee__first_name__iregex: v.optional(v.string()),
        assignee__first_name__isnull: v.optional(v.string()),
        assignee__first_name__istartswith: v.optional(v.string()),
        assignee__first_name__search: v.optional(v.string()),
        assignee__in: v.optional(v.string()),
        assignee__last_name: v.optional(v.string()),
        assignee__last_name__icontains: v.optional(v.string()),
        assignee__last_name__iregex: v.optional(v.string()),
        assignee__last_name__isnull: v.optional(v.string()),
        assignee__last_name__istartswith: v.optional(v.string()),
        assignee__last_name__search: v.optional(v.string()),
        assignee__phone: v.optional(v.string()),
        assignee__phone__icontains: v.optional(v.string()),
        assignee__phone__iregex: v.optional(v.string()),
        assignee__phone__isnull: v.optional(v.string()),
        assignee__phone__istartswith: v.optional(v.string()),
        assignee__phone__search: v.optional(v.string()),
        assignee_id: v.optional(v.string()),
        assignee_id__in: v.optional(v.string()),
        assignee_id__isnull: v.optional(v.string()),
        assignee_proximity: v.optional(v.picklist(['away', 'near'])),
        assignee_proximity__in: v.optional(v.string()),
        barcodes__contained_by: v.optional(v.string()),
        barcodes__contains: v.optional(v.string()),
        barcodes__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        barcodes__overlap: v.optional(v.string()),
        cancelled_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        cancelled_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        cancelled_at__gt: v.optional(v.string()),
        cancelled_at__gt_or_isnull: v.optional(v.string()),
        cancelled_at__gte: v.optional(v.string()),
        cancelled_at__gte_or_isnull: v.optional(v.string()),
        cancelled_at__lt: v.optional(v.string()),
        cancelled_at__lt_or_isnull: v.optional(v.string()),
        cancelled_at__lte: v.optional(v.string()),
        cancelled_at__lte_or_isnull: v.optional(v.string()),
        category: v.optional(v.picklist(['assignment', 'pick_up', 'drop_off', 'warehouse'])),
        category__in: v.optional(v.string()),
        complete_after__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_after__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_after__gt: v.optional(v.string()),
        complete_after__gt_or_isnull: v.optional(v.string()),
        complete_after__gte: v.optional(v.string()),
        complete_after__gte_or_isnull: v.optional(v.string()),
        complete_after__lt: v.optional(v.string()),
        complete_after__lt_or_isnull: v.optional(v.string()),
        complete_after__lte: v.optional(v.string()),
        complete_after__lte_or_isnull: v.optional(v.string()),
        complete_before__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_before__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_before__gt: v.optional(v.string()),
        complete_before__gt_or_isnull: v.optional(v.string()),
        complete_before__gte: v.optional(v.string()),
        complete_before__gte_or_isnull: v.optional(v.string()),
        complete_before__lt: v.optional(v.string()),
        complete_before__lt_or_isnull: v.optional(v.string()),
        complete_before__lte: v.optional(v.string()),
        complete_before__lte_or_isnull: v.optional(v.string()),
        completed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__gt: v.optional(v.string()),
        completed_at__gt_or_isnull: v.optional(v.string()),
        completed_at__gte: v.optional(v.string()),
        completed_at__gte_or_isnull: v.optional(v.string()),
        completed_at__lt: v.optional(v.string()),
        completed_at__lt_or_isnull: v.optional(v.string()),
        completed_at__lte: v.optional(v.string()),
        completed_at__lte_or_isnull: v.optional(v.string()),
        contact__company__icontains: v.optional(v.string()),
        contact__company__in: v.optional(v.string()),
        contact__company__iregex: v.optional(v.string()),
        contact__company__istartswith: v.optional(v.string()),
        contact__company__search: v.optional(v.string()),
        contact__email: v.optional(v.string()),
        contact__email__icontains: v.optional(v.string()),
        contact__email__in: v.optional(v.string()),
        contact__email__iregex: v.optional(v.string()),
        contact__email__istartswith: v.optional(v.string()),
        contact__email__search: v.optional(v.string()),
        contact__emails__contained_by: v.optional(v.string()),
        contact__emails__contains: v.optional(v.string()),
        contact__emails__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__emails__overlap: v.optional(v.string()),
        contact__name: v.optional(v.string()),
        contact__name__icontains: v.optional(v.string()),
        contact__name__in: v.optional(v.string()),
        contact__name__iregex: v.optional(v.string()),
        contact__name__istartswith: v.optional(v.string()),
        contact__name__search: v.optional(v.string()),
        contact__notes: v.optional(v.string()),
        contact__notes__icontains: v.optional(v.string()),
        contact__notes__in: v.optional(v.string()),
        contact__notes__iregex: v.optional(v.string()),
        contact__notes__istartswith: v.optional(v.string()),
        contact__notes__search: v.optional(v.string()),
        contact__phone: v.optional(v.string()),
        contact__phone__icontains: v.optional(v.string()),
        contact__phone__in: v.optional(v.string()),
        contact__phone__iregex: v.optional(v.string()),
        contact__phone__istartswith: v.optional(v.string()),
        contact__phone__search: v.optional(v.string()),
        contact__phones__contained_by: v.optional(v.string()),
        contact__phones__contains: v.optional(v.string()),
        contact__phones__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__phones__overlap: v.optional(v.string()),
        contact_data: v.optional(v.string()),
        contact_id: v.optional(v.string()),
        contact_id__in: v.optional(v.string()),
        contact_id__isnull: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        created_by: v.optional(v.string()),
        created_by__in: v.optional(v.string()),
        created_by__isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        description: v.optional(v.string()),
        description__icontains: v.optional(v.string()),
        description__iregex: v.optional(v.string()),
        description__istartswith: v.optional(v.string()),
        description__search: v.optional(v.string()),
        duration: v.optional(v.string()),
        duration__gt: v.optional(v.string()),
        duration__gte: v.optional(v.string()),
        duration__lt: v.optional(v.string()),
        duration__lte: v.optional(v.string()),
        external_id: v.optional(v.string()),
        external_id__icontains: v.optional(v.string()),
        external_id__in: v.optional(v.string()),
        external_id__iregex: v.optional(v.string()),
        external_id__isnull: v.optional(v.string()),
        external_id__istartswith: v.optional(v.string()),
        external_id__search: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.optional(v.string()),
        id__in: v.optional(v.string()),
        is_optimal: v.optional(v.string()),
        is_optimal__isnull: v.optional(v.string()),
        metadata__accepted_distance: v.optional(v.string()),
        metadata__accepted_distance__gt: v.optional(v.string()),
        metadata__accepted_distance__gte: v.optional(v.string()),
        metadata__accepted_distance__lt: v.optional(v.string()),
        metadata__accepted_distance__lte: v.optional(v.string()),
        metadata__accepted_duration: v.optional(v.string()),
        metadata__accepted_duration__gt: v.optional(v.string()),
        metadata__accepted_duration__gte: v.optional(v.string()),
        metadata__accepted_duration__lt: v.optional(v.string()),
        metadata__accepted_duration__lte: v.optional(v.string()),
        metadata__active_distance: v.optional(v.string()),
        metadata__active_distance__gt: v.optional(v.string()),
        metadata__active_distance__gte: v.optional(v.string()),
        metadata__active_distance__lt: v.optional(v.string()),
        metadata__active_distance__lte: v.optional(v.string()),
        metadata__active_duration: v.optional(v.string()),
        metadata__active_duration__gt: v.optional(v.string()),
        metadata__active_duration__gte: v.optional(v.string()),
        metadata__active_duration__lt: v.optional(v.string()),
        metadata__active_duration__lte: v.optional(v.string()),
        metadata__assigned_distance: v.optional(v.string()),
        metadata__assigned_distance__gt: v.optional(v.string()),
        metadata__assigned_distance__gte: v.optional(v.string()),
        metadata__assigned_distance__lt: v.optional(v.string()),
        metadata__assigned_distance__lte: v.optional(v.string()),
        metadata__assigned_duration: v.optional(v.string()),
        metadata__assigned_duration__gt: v.optional(v.string()),
        metadata__assigned_duration__gte: v.optional(v.string()),
        metadata__assigned_duration__lt: v.optional(v.string()),
        metadata__assigned_duration__lte: v.optional(v.string()),
        metadata__cancelled_distance: v.optional(v.string()),
        metadata__cancelled_distance__gt: v.optional(v.string()),
        metadata__cancelled_distance__gte: v.optional(v.string()),
        metadata__cancelled_distance__lt: v.optional(v.string()),
        metadata__cancelled_distance__lte: v.optional(v.string()),
        metadata__cancelled_duration: v.optional(v.string()),
        metadata__cancelled_duration__gt: v.optional(v.string()),
        metadata__cancelled_duration__gte: v.optional(v.string()),
        metadata__cancelled_duration__lt: v.optional(v.string()),
        metadata__cancelled_duration__lte: v.optional(v.string()),
        metadata__completed_distance: v.optional(v.string()),
        metadata__completed_distance__gt: v.optional(v.string()),
        metadata__completed_distance__gte: v.optional(v.string()),
        metadata__completed_distance__lt: v.optional(v.string()),
        metadata__completed_distance__lte: v.optional(v.string()),
        metadata__completed_duration: v.optional(v.string()),
        metadata__completed_duration__gt: v.optional(v.string()),
        metadata__completed_duration__gte: v.optional(v.string()),
        metadata__completed_duration__lt: v.optional(v.string()),
        metadata__completed_duration__lte: v.optional(v.string()),
        metadata__documents_count: v.optional(v.string()),
        metadata__documents_count__gt: v.optional(v.string()),
        metadata__documents_count__gte: v.optional(v.string()),
        metadata__documents_count__lt: v.optional(v.string()),
        metadata__documents_count__lte: v.optional(v.string()),
        metadata__events_count: v.optional(v.string()),
        metadata__events_count__gt: v.optional(v.string()),
        metadata__events_count__gte: v.optional(v.string()),
        metadata__events_count__lt: v.optional(v.string()),
        metadata__events_count__lte: v.optional(v.string()),
        metadata__failed_distance: v.optional(v.string()),
        metadata__failed_distance__gt: v.optional(v.string()),
        metadata__failed_distance__gte: v.optional(v.string()),
        metadata__failed_distance__lt: v.optional(v.string()),
        metadata__failed_distance__lte: v.optional(v.string()),
        metadata__failed_duration: v.optional(v.string()),
        metadata__failed_duration__gt: v.optional(v.string()),
        metadata__failed_duration__gte: v.optional(v.string()),
        metadata__failed_duration__lt: v.optional(v.string()),
        metadata__failed_duration__lte: v.optional(v.string()),
        metadata__forms_completed_count: v.optional(v.string()),
        metadata__forms_completed_count__gt: v.optional(v.string()),
        metadata__forms_completed_count__gte: v.optional(v.string()),
        metadata__forms_completed_count__lt: v.optional(v.string()),
        metadata__forms_completed_count__lte: v.optional(v.string()),
        metadata__forms_count: v.optional(v.string()),
        metadata__forms_count__gt: v.optional(v.string()),
        metadata__forms_count__gte: v.optional(v.string()),
        metadata__forms_count__lt: v.optional(v.string()),
        metadata__forms_count__lte: v.optional(v.string()),
        metadata__last_accepted_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_accepted_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_accepted_at__gt: v.optional(v.string()),
        metadata__last_accepted_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_accepted_at__gte: v.optional(v.string()),
        metadata__last_accepted_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_accepted_at__lt: v.optional(v.string()),
        metadata__last_accepted_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_accepted_at__lte: v.optional(v.string()),
        metadata__last_accepted_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_active_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_active_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_active_at__gt: v.optional(v.string()),
        metadata__last_active_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_active_at__gte: v.optional(v.string()),
        metadata__last_active_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_active_at__lt: v.optional(v.string()),
        metadata__last_active_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_active_at__lte: v.optional(v.string()),
        metadata__last_active_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_assigned_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_assigned_at__gt: v.optional(v.string()),
        metadata__last_assigned_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__gte: v.optional(v.string()),
        metadata__last_assigned_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__lt: v.optional(v.string()),
        metadata__last_assigned_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__lte: v.optional(v.string()),
        metadata__last_assigned_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_cancelled_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_cancelled_at__gt: v.optional(v.string()),
        metadata__last_cancelled_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__gte: v.optional(v.string()),
        metadata__last_cancelled_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__lt: v.optional(v.string()),
        metadata__last_cancelled_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__lte: v.optional(v.string()),
        metadata__last_cancelled_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_completed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_completed_at__gt: v.optional(v.string()),
        metadata__last_completed_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__gte: v.optional(v.string()),
        metadata__last_completed_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__lt: v.optional(v.string()),
        metadata__last_completed_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__lte: v.optional(v.string()),
        metadata__last_completed_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_failed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_failed_at__gt: v.optional(v.string()),
        metadata__last_failed_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__gte: v.optional(v.string()),
        metadata__last_failed_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__lt: v.optional(v.string()),
        metadata__last_failed_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__lte: v.optional(v.string()),
        metadata__last_failed_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_transit_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_transit_at__gt: v.optional(v.string()),
        metadata__last_transit_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__gte: v.optional(v.string()),
        metadata__last_transit_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__lt: v.optional(v.string()),
        metadata__last_transit_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__lte: v.optional(v.string()),
        metadata__last_transit_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_unassigned_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_unassigned_at__gt: v.optional(v.string()),
        metadata__last_unassigned_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__gte: v.optional(v.string()),
        metadata__last_unassigned_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__lt: v.optional(v.string()),
        metadata__last_unassigned_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__lte: v.optional(v.string()),
        metadata__last_unassigned_at__lte_or_isnull: v.optional(v.string()),
        metadata__signatures_count: v.optional(v.string()),
        metadata__signatures_count__gt: v.optional(v.string()),
        metadata__signatures_count__gte: v.optional(v.string()),
        metadata__signatures_count__lt: v.optional(v.string()),
        metadata__signatures_count__lte: v.optional(v.string()),
        metadata__task_event_notes_count: v.optional(v.string()),
        metadata__task_event_notes_count__gt: v.optional(v.string()),
        metadata__task_event_notes_count__gte: v.optional(v.string()),
        metadata__task_event_notes_count__lt: v.optional(v.string()),
        metadata__task_event_notes_count__lte: v.optional(v.string()),
        metadata__transit_distance: v.optional(v.string()),
        metadata__transit_distance__gt: v.optional(v.string()),
        metadata__transit_distance__gte: v.optional(v.string()),
        metadata__transit_distance__lt: v.optional(v.string()),
        metadata__transit_distance__lte: v.optional(v.string()),
        metadata__transit_duration: v.optional(v.string()),
        metadata__transit_duration__gt: v.optional(v.string()),
        metadata__transit_duration__gte: v.optional(v.string()),
        metadata__transit_duration__lt: v.optional(v.string()),
        metadata__transit_duration__lte: v.optional(v.string()),
        metadata__unassigned_distance: v.optional(v.string()),
        metadata__unassigned_distance__gt: v.optional(v.string()),
        metadata__unassigned_distance__gte: v.optional(v.string()),
        metadata__unassigned_distance__lt: v.optional(v.string()),
        metadata__unassigned_distance__lte: v.optional(v.string()),
        metadata__unassigned_duration: v.optional(v.string()),
        metadata__unassigned_duration__gt: v.optional(v.string()),
        metadata__unassigned_duration__gte: v.optional(v.string()),
        metadata__unassigned_duration__lt: v.optional(v.string()),
        metadata__unassigned_duration__lte: v.optional(v.string()),
        'metafields__namespace:key': v.optional(v.string()),
        order: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        order__auto_assign: v.optional(v.string()),
        order__created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        order__created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        order__created_at__gt: v.optional(v.string()),
        order__created_at__gt_or_isnull: v.optional(v.string()),
        order__created_at__gte: v.optional(v.string()),
        order__created_at__gte_or_isnull: v.optional(v.string()),
        order__created_at__lt: v.optional(v.string()),
        order__created_at__lt_or_isnull: v.optional(v.string()),
        order__created_at__lte: v.optional(v.string()),
        order__created_at__lte_or_isnull: v.optional(v.string()),
        order__created_by: v.optional(v.string()),
        order__created_by__in: v.optional(v.string()),
        order__created_by__isnull: v.optional(v.string()),
        order__external_id: v.optional(v.string()),
        order__external_id__icontains: v.optional(v.string()),
        order__external_id__in: v.optional(v.string()),
        order__external_id__iregex: v.optional(v.string()),
        order__external_id__isnull: v.optional(v.string()),
        order__external_id__istartswith: v.optional(v.string()),
        order__external_id__search: v.optional(v.string()),
        order__in: v.optional(v.string()),
        order__orderer: v.optional(v.string()),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        order__reference: v.optional(v.string()),
        order__reference__icontains: v.optional(v.string()),
        order__reference__in: v.optional(v.string()),
        order__reference__iregex: v.optional(v.string()),
        order__reference__istartswith: v.optional(v.string()),
        order__reference__search: v.optional(v.string()),
        order_id: v.optional(v.string()),
        order_id__in: v.optional(v.string()),
        order_id__isnull: v.optional(v.string()),
        orderer: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        orderer__id: v.optional(v.string()),
        orderer__id__in: v.optional(v.string()),
        orderer__id__isnull: v.optional(v.string()),
        orderer__in: v.optional(v.string()),
        orderer__name: v.optional(v.string()),
        orderer__name__icontains: v.optional(v.string()),
        orderer_id: v.optional(v.string()),
        orderer_id__in: v.optional(v.string()),
        orderer_id__isnull: v.optional(v.string()),
        ordering: v.optional(v.string()),
        owner_id: v.optional(v.string()),
        owner_id__in: v.optional(v.string()),
        owner_id__isnull: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        position__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        position__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        position__gt: v.optional(v.string()),
        position__gt_or_isnull: v.optional(v.string()),
        position__gte: v.optional(v.string()),
        position__gte_or_isnull: v.optional(v.string()),
        position__lt: v.optional(v.string()),
        position__lt_or_isnull: v.optional(v.string()),
        position__lte: v.optional(v.string()),
        position__lte_or_isnull: v.optional(v.string()),
        previous_assignees__contained_by: v.optional(v.string()),
        previous_assignees__contains: v.optional(v.string()),
        previous_assignees__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        previous_assignees__overlap: v.optional(v.string()),
        priority: v.optional(v.string()),
        priority__gt: v.optional(v.string()),
        priority__gte: v.optional(v.string()),
        priority__in: v.optional(v.string()),
        priority__lt: v.optional(v.string()),
        priority__lte: v.optional(v.string()),
        receiver: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        receiver__in: v.optional(v.string()),
        receiver_id: v.optional(v.string()),
        receiver_id__in: v.optional(v.string()),
        receiver_id__isnull: v.optional(v.string()),
        reference: v.optional(v.string()),
        reference__icontains: v.optional(v.string()),
        reference__in: v.optional(v.string()),
        reference__iregex: v.optional(v.string()),
        reference__istartswith: v.optional(v.string()),
        reference__search: v.optional(v.string()),
        route: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        route__in: v.optional(v.string()),
        route_id: v.optional(v.string()),
        route_id__in: v.optional(v.string()),
        route_id__isnull: v.optional(v.string()),
        scheduled_time__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduled_time__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduled_time__gt: v.optional(v.string()),
        scheduled_time__gt_or_isnull: v.optional(v.string()),
        scheduled_time__gte: v.optional(v.string()),
        scheduled_time__gte_or_isnull: v.optional(v.string()),
        scheduled_time__lt: v.optional(v.string()),
        scheduled_time__lt_or_isnull: v.optional(v.string()),
        scheduled_time__lte: v.optional(v.string()),
        scheduled_time__lte_or_isnull: v.optional(v.string()),
        search: v.optional(v.string()),
        size__contained_by: v.optional(v.string()),
        size__contains: v.optional(v.string()),
        size__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        size__overlap: v.optional(v.string()),
        state: v.optional(
          v.picklist([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
          ]),
        ),
        state__in: v.optional(v.string()),
        state__in_or_isnull: v.optional(v.string()),
        state__not_in: v.optional(v.string()),
        state__not_in_or_isnull: v.optional(v.string()),
        task_import: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        task_import__in: v.optional(v.string()),
        unassignee_id: v.optional(v.string()),
        unassignee_id__in: v.optional(v.string()),
        unassignee_id__isnull: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        updated_at_delay_latest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getScenesOrderList: oc
    .route({ method: 'GET', path: '/scenes/order_list/', tags: ['scenes'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        external_id: v.optional(v.string()),
        id: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        reference: v.optional(v.string()),
        search: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  getScenesRecurrenceList: oc
    .route({ method: 'GET', path: '/scenes/recurrence_list/', tags: ['scenes'] })
    .input(
      v.object({
        account: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        account__in: v.optional(v.string()),
        assign_worker: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        assignee__in: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        created_by: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        created_by__in: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_active: v.optional(v.string()),
        last_errored_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        last_errored_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        last_errored_at__gt: v.optional(v.string()),
        last_errored_at__gt_or_isnull: v.optional(v.string()),
        last_errored_at__gte: v.optional(v.string()),
        last_errored_at__gte_or_isnull: v.optional(v.string()),
        last_errored_at__lt: v.optional(v.string()),
        last_errored_at__lt_or_isnull: v.optional(v.string()),
        last_errored_at__lte: v.optional(v.string()),
        last_errored_at__lte_or_isnull: v.optional(v.string()),
        last_recurred_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        last_recurred_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        last_recurred_at__gt: v.optional(v.string()),
        last_recurred_at__gt_or_isnull: v.optional(v.string()),
        last_recurred_at__gte: v.optional(v.string()),
        last_recurred_at__gte_or_isnull: v.optional(v.string()),
        last_recurred_at__lt: v.optional(v.string()),
        last_recurred_at__lt_or_isnull: v.optional(v.string()),
        last_recurred_at__lte: v.optional(v.string()),
        last_recurred_at__lte_or_isnull: v.optional(v.string()),
        last_scheduled_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        last_scheduled_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        last_scheduled_at__gt: v.optional(v.string()),
        last_scheduled_at__gt_or_isnull: v.optional(v.string()),
        last_scheduled_at__gte: v.optional(v.string()),
        last_scheduled_at__gte_or_isnull: v.optional(v.string()),
        last_scheduled_at__lt: v.optional(v.string()),
        last_scheduled_at__lt_or_isnull: v.optional(v.string()),
        last_scheduled_at__lte: v.optional(v.string()),
        last_scheduled_at__lte_or_isnull: v.optional(v.string()),
        next_scheduled_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        next_scheduled_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        next_scheduled_at__gt: v.optional(v.string()),
        next_scheduled_at__gt_or_isnull: v.optional(v.string()),
        next_scheduled_at__gte: v.optional(v.string()),
        next_scheduled_at__gte_or_isnull: v.optional(v.string()),
        next_scheduled_at__lt: v.optional(v.string()),
        next_scheduled_at__lt_or_isnull: v.optional(v.string()),
        next_scheduled_at__lte: v.optional(v.string()),
        next_scheduled_at__lte_or_isnull: v.optional(v.string()),
        order: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        search: v.optional(v.string()),
        tasks_data__address__formatted_address__exact: v.optional(v.string()),
        tasks_data__address__formatted_address__icontains: v.optional(v.string()),
        tasks_data__address__formatted_address__in: v.optional(v.string()),
        tasks_data__category__exact: v.optional(v.string()),
        tasks_data__category__in: v.optional(v.string()),
        tasks_data__contact__company__exact: v.optional(v.string()),
        tasks_data__contact__company__icontains: v.optional(v.string()),
        tasks_data__contact__company__in: v.optional(v.string()),
        tasks_data__contact__emails__contains: v.optional(v.string()),
        tasks_data__contact__emails__isnull: v.optional(v.string()),
        tasks_data__contact__name__exact: v.optional(v.string()),
        tasks_data__contact__name__icontains: v.optional(v.string()),
        tasks_data__contact__name__in: v.optional(v.string()),
        tasks_data__contact__notes__exact: v.optional(v.string()),
        tasks_data__contact__notes__icontains: v.optional(v.string()),
        tasks_data__contact__phones__contains: v.optional(v.string()),
        tasks_data__contact__phones__isnull: v.optional(v.string()),
        tasks_data__description__icontains: v.optional(v.string()),
        tasks_data__state__exact: v.optional(v.string()),
        tasks_data__state__in: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  getScenesTaskList: oc
    .route({ method: 'GET', path: '/scenes/task_list/', tags: ['scenes'] })
    .input(
      v.object({
        account: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        account__in: v.optional(v.string()),
        address__apartment_number: v.optional(v.string()),
        address__apartment_number__icontains: v.optional(v.string()),
        address__apartment_number__in: v.optional(v.string()),
        address__apartment_number__iregex: v.optional(v.string()),
        address__apartment_number__istartswith: v.optional(v.string()),
        address__apartment_number__search: v.optional(v.string()),
        address__city: v.optional(v.string()),
        address__city__icontains: v.optional(v.string()),
        address__city__in: v.optional(v.string()),
        address__city__iregex: v.optional(v.string()),
        address__city__istartswith: v.optional(v.string()),
        address__city__search: v.optional(v.string()),
        address__country: v.optional(v.string()),
        address__country__icontains: v.optional(v.string()),
        address__country__in: v.optional(v.string()),
        address__country__iregex: v.optional(v.string()),
        address__country__istartswith: v.optional(v.string()),
        address__country__search: v.optional(v.string()),
        address__country_code: v.optional(v.string()),
        address__country_code__icontains: v.optional(v.string()),
        address__country_code__in: v.optional(v.string()),
        address__country_code__iregex: v.optional(v.string()),
        address__country_code__istartswith: v.optional(v.string()),
        address__country_code__search: v.optional(v.string()),
        address__formatted_address: v.optional(v.string()),
        address__formatted_address__icontains: v.optional(v.string()),
        address__formatted_address__in: v.optional(v.string()),
        address__formatted_address__iregex: v.optional(v.string()),
        address__formatted_address__istartswith: v.optional(v.string()),
        address__formatted_address__search: v.optional(v.string()),
        address__geocode_failed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocode_failed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocode_failed_at__gt: v.optional(v.string()),
        address__geocode_failed_at__gt_or_isnull: v.optional(v.string()),
        address__geocode_failed_at__gte: v.optional(v.string()),
        address__geocode_failed_at__gte_or_isnull: v.optional(v.string()),
        address__geocode_failed_at__lt: v.optional(v.string()),
        address__geocode_failed_at__lt_or_isnull: v.optional(v.string()),
        address__geocode_failed_at__lte: v.optional(v.string()),
        address__geocode_failed_at__lte_or_isnull: v.optional(v.string()),
        address__geocoded_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocoded_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocoded_at__gt: v.optional(v.string()),
        address__geocoded_at__gt_or_isnull: v.optional(v.string()),
        address__geocoded_at__gte: v.optional(v.string()),
        address__geocoded_at__gte_or_isnull: v.optional(v.string()),
        address__geocoded_at__lt: v.optional(v.string()),
        address__geocoded_at__lt_or_isnull: v.optional(v.string()),
        address__geocoded_at__lte: v.optional(v.string()),
        address__geocoded_at__lte_or_isnull: v.optional(v.string()),
        address__google_place_id: v.optional(v.string()),
        address__google_place_id__icontains: v.optional(v.string()),
        address__google_place_id__in: v.optional(v.string()),
        address__google_place_id__iregex: v.optional(v.string()),
        address__google_place_id__istartswith: v.optional(v.string()),
        address__google_place_id__search: v.optional(v.string()),
        address__house_number: v.optional(v.string()),
        address__house_number__icontains: v.optional(v.string()),
        address__house_number__in: v.optional(v.string()),
        address__house_number__iregex: v.optional(v.string()),
        address__house_number__istartswith: v.optional(v.string()),
        address__house_number__search: v.optional(v.string()),
        address__point_of_interest: v.optional(v.string()),
        address__point_of_interest__icontains: v.optional(v.string()),
        address__point_of_interest__in: v.optional(v.string()),
        address__point_of_interest__iregex: v.optional(v.string()),
        address__point_of_interest__istartswith: v.optional(v.string()),
        address__point_of_interest__search: v.optional(v.string()),
        address__postal_code: v.optional(v.string()),
        address__postal_code__icontains: v.optional(v.string()),
        address__postal_code__in: v.optional(v.string()),
        address__postal_code__iregex: v.optional(v.string()),
        address__postal_code__istartswith: v.optional(v.string()),
        address__postal_code__search: v.optional(v.string()),
        address__raw_address: v.optional(v.string()),
        address__raw_address__icontains: v.optional(v.string()),
        address__raw_address__in: v.optional(v.string()),
        address__raw_address__iregex: v.optional(v.string()),
        address__raw_address__istartswith: v.optional(v.string()),
        address__raw_address__search: v.optional(v.string()),
        address__state: v.optional(v.string()),
        address__state__icontains: v.optional(v.string()),
        address__state__in: v.optional(v.string()),
        address__state__iregex: v.optional(v.string()),
        address__state__istartswith: v.optional(v.string()),
        address__state__search: v.optional(v.string()),
        address__street: v.optional(v.string()),
        address__street__icontains: v.optional(v.string()),
        address__street__in: v.optional(v.string()),
        address__street__iregex: v.optional(v.string()),
        address__street__istartswith: v.optional(v.string()),
        address__street__search: v.optional(v.string()),
        address_data: v.optional(v.string()),
        address_id: v.optional(v.string()),
        address_id__in: v.optional(v.string()),
        address_id__isnull: v.optional(v.string()),
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        assignee__email: v.optional(v.string()),
        assignee__email__icontains: v.optional(v.string()),
        assignee__email__iregex: v.optional(v.string()),
        assignee__email__isnull: v.optional(v.string()),
        assignee__email__istartswith: v.optional(v.string()),
        assignee__email__search: v.optional(v.string()),
        assignee__first_name: v.optional(v.string()),
        assignee__first_name__icontains: v.optional(v.string()),
        assignee__first_name__iregex: v.optional(v.string()),
        assignee__first_name__isnull: v.optional(v.string()),
        assignee__first_name__istartswith: v.optional(v.string()),
        assignee__first_name__search: v.optional(v.string()),
        assignee__in: v.optional(v.string()),
        assignee__last_name: v.optional(v.string()),
        assignee__last_name__icontains: v.optional(v.string()),
        assignee__last_name__iregex: v.optional(v.string()),
        assignee__last_name__isnull: v.optional(v.string()),
        assignee__last_name__istartswith: v.optional(v.string()),
        assignee__last_name__search: v.optional(v.string()),
        assignee__phone: v.optional(v.string()),
        assignee__phone__icontains: v.optional(v.string()),
        assignee__phone__iregex: v.optional(v.string()),
        assignee__phone__isnull: v.optional(v.string()),
        assignee__phone__istartswith: v.optional(v.string()),
        assignee__phone__search: v.optional(v.string()),
        assignee_id: v.optional(v.string()),
        assignee_id__in: v.optional(v.string()),
        assignee_id__isnull: v.optional(v.string()),
        assignee_proximity: v.optional(v.picklist(['away', 'near'])),
        assignee_proximity__in: v.optional(v.string()),
        barcodes__contained_by: v.optional(v.string()),
        barcodes__contains: v.optional(v.string()),
        barcodes__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        barcodes__overlap: v.optional(v.string()),
        cancelled_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        cancelled_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        cancelled_at__gt: v.optional(v.string()),
        cancelled_at__gt_or_isnull: v.optional(v.string()),
        cancelled_at__gte: v.optional(v.string()),
        cancelled_at__gte_or_isnull: v.optional(v.string()),
        cancelled_at__lt: v.optional(v.string()),
        cancelled_at__lt_or_isnull: v.optional(v.string()),
        cancelled_at__lte: v.optional(v.string()),
        cancelled_at__lte_or_isnull: v.optional(v.string()),
        category: v.optional(v.picklist(['assignment', 'pick_up', 'drop_off', 'warehouse'])),
        category__in: v.optional(v.string()),
        complete_after__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_after__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_after__gt: v.optional(v.string()),
        complete_after__gt_or_isnull: v.optional(v.string()),
        complete_after__gte: v.optional(v.string()),
        complete_after__gte_or_isnull: v.optional(v.string()),
        complete_after__lt: v.optional(v.string()),
        complete_after__lt_or_isnull: v.optional(v.string()),
        complete_after__lte: v.optional(v.string()),
        complete_after__lte_or_isnull: v.optional(v.string()),
        complete_before__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_before__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_before__gt: v.optional(v.string()),
        complete_before__gt_or_isnull: v.optional(v.string()),
        complete_before__gte: v.optional(v.string()),
        complete_before__gte_or_isnull: v.optional(v.string()),
        complete_before__lt: v.optional(v.string()),
        complete_before__lt_or_isnull: v.optional(v.string()),
        complete_before__lte: v.optional(v.string()),
        complete_before__lte_or_isnull: v.optional(v.string()),
        completed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__gt: v.optional(v.string()),
        completed_at__gt_or_isnull: v.optional(v.string()),
        completed_at__gte: v.optional(v.string()),
        completed_at__gte_or_isnull: v.optional(v.string()),
        completed_at__lt: v.optional(v.string()),
        completed_at__lt_or_isnull: v.optional(v.string()),
        completed_at__lte: v.optional(v.string()),
        completed_at__lte_or_isnull: v.optional(v.string()),
        contact__company__icontains: v.optional(v.string()),
        contact__company__in: v.optional(v.string()),
        contact__company__iregex: v.optional(v.string()),
        contact__company__istartswith: v.optional(v.string()),
        contact__company__search: v.optional(v.string()),
        contact__email: v.optional(v.string()),
        contact__email__icontains: v.optional(v.string()),
        contact__email__in: v.optional(v.string()),
        contact__email__iregex: v.optional(v.string()),
        contact__email__istartswith: v.optional(v.string()),
        contact__email__search: v.optional(v.string()),
        contact__emails__contained_by: v.optional(v.string()),
        contact__emails__contains: v.optional(v.string()),
        contact__emails__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__emails__overlap: v.optional(v.string()),
        contact__name: v.optional(v.string()),
        contact__name__icontains: v.optional(v.string()),
        contact__name__in: v.optional(v.string()),
        contact__name__iregex: v.optional(v.string()),
        contact__name__istartswith: v.optional(v.string()),
        contact__name__search: v.optional(v.string()),
        contact__notes: v.optional(v.string()),
        contact__notes__icontains: v.optional(v.string()),
        contact__notes__in: v.optional(v.string()),
        contact__notes__iregex: v.optional(v.string()),
        contact__notes__istartswith: v.optional(v.string()),
        contact__notes__search: v.optional(v.string()),
        contact__phone: v.optional(v.string()),
        contact__phone__icontains: v.optional(v.string()),
        contact__phone__in: v.optional(v.string()),
        contact__phone__iregex: v.optional(v.string()),
        contact__phone__istartswith: v.optional(v.string()),
        contact__phone__search: v.optional(v.string()),
        contact__phones__contained_by: v.optional(v.string()),
        contact__phones__contains: v.optional(v.string()),
        contact__phones__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__phones__overlap: v.optional(v.string()),
        contact_data: v.optional(v.string()),
        contact_id: v.optional(v.string()),
        contact_id__in: v.optional(v.string()),
        contact_id__isnull: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        created_by: v.optional(v.string()),
        created_by__in: v.optional(v.string()),
        created_by__isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        description: v.optional(v.string()),
        description__icontains: v.optional(v.string()),
        description__iregex: v.optional(v.string()),
        description__istartswith: v.optional(v.string()),
        description__search: v.optional(v.string()),
        duration: v.optional(v.string()),
        duration__gt: v.optional(v.string()),
        duration__gte: v.optional(v.string()),
        duration__lt: v.optional(v.string()),
        duration__lte: v.optional(v.string()),
        external_id: v.optional(v.string()),
        external_id__icontains: v.optional(v.string()),
        external_id__in: v.optional(v.string()),
        external_id__iregex: v.optional(v.string()),
        external_id__isnull: v.optional(v.string()),
        external_id__istartswith: v.optional(v.string()),
        external_id__search: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.optional(v.string()),
        id__in: v.optional(v.string()),
        is_optimal: v.optional(v.string()),
        is_optimal__isnull: v.optional(v.string()),
        metadata__accepted_distance: v.optional(v.string()),
        metadata__accepted_distance__gt: v.optional(v.string()),
        metadata__accepted_distance__gte: v.optional(v.string()),
        metadata__accepted_distance__lt: v.optional(v.string()),
        metadata__accepted_distance__lte: v.optional(v.string()),
        metadata__accepted_duration: v.optional(v.string()),
        metadata__accepted_duration__gt: v.optional(v.string()),
        metadata__accepted_duration__gte: v.optional(v.string()),
        metadata__accepted_duration__lt: v.optional(v.string()),
        metadata__accepted_duration__lte: v.optional(v.string()),
        metadata__active_distance: v.optional(v.string()),
        metadata__active_distance__gt: v.optional(v.string()),
        metadata__active_distance__gte: v.optional(v.string()),
        metadata__active_distance__lt: v.optional(v.string()),
        metadata__active_distance__lte: v.optional(v.string()),
        metadata__active_duration: v.optional(v.string()),
        metadata__active_duration__gt: v.optional(v.string()),
        metadata__active_duration__gte: v.optional(v.string()),
        metadata__active_duration__lt: v.optional(v.string()),
        metadata__active_duration__lte: v.optional(v.string()),
        metadata__assigned_distance: v.optional(v.string()),
        metadata__assigned_distance__gt: v.optional(v.string()),
        metadata__assigned_distance__gte: v.optional(v.string()),
        metadata__assigned_distance__lt: v.optional(v.string()),
        metadata__assigned_distance__lte: v.optional(v.string()),
        metadata__assigned_duration: v.optional(v.string()),
        metadata__assigned_duration__gt: v.optional(v.string()),
        metadata__assigned_duration__gte: v.optional(v.string()),
        metadata__assigned_duration__lt: v.optional(v.string()),
        metadata__assigned_duration__lte: v.optional(v.string()),
        metadata__cancelled_distance: v.optional(v.string()),
        metadata__cancelled_distance__gt: v.optional(v.string()),
        metadata__cancelled_distance__gte: v.optional(v.string()),
        metadata__cancelled_distance__lt: v.optional(v.string()),
        metadata__cancelled_distance__lte: v.optional(v.string()),
        metadata__cancelled_duration: v.optional(v.string()),
        metadata__cancelled_duration__gt: v.optional(v.string()),
        metadata__cancelled_duration__gte: v.optional(v.string()),
        metadata__cancelled_duration__lt: v.optional(v.string()),
        metadata__cancelled_duration__lte: v.optional(v.string()),
        metadata__completed_distance: v.optional(v.string()),
        metadata__completed_distance__gt: v.optional(v.string()),
        metadata__completed_distance__gte: v.optional(v.string()),
        metadata__completed_distance__lt: v.optional(v.string()),
        metadata__completed_distance__lte: v.optional(v.string()),
        metadata__completed_duration: v.optional(v.string()),
        metadata__completed_duration__gt: v.optional(v.string()),
        metadata__completed_duration__gte: v.optional(v.string()),
        metadata__completed_duration__lt: v.optional(v.string()),
        metadata__completed_duration__lte: v.optional(v.string()),
        metadata__documents_count: v.optional(v.string()),
        metadata__documents_count__gt: v.optional(v.string()),
        metadata__documents_count__gte: v.optional(v.string()),
        metadata__documents_count__lt: v.optional(v.string()),
        metadata__documents_count__lte: v.optional(v.string()),
        metadata__events_count: v.optional(v.string()),
        metadata__events_count__gt: v.optional(v.string()),
        metadata__events_count__gte: v.optional(v.string()),
        metadata__events_count__lt: v.optional(v.string()),
        metadata__events_count__lte: v.optional(v.string()),
        metadata__failed_distance: v.optional(v.string()),
        metadata__failed_distance__gt: v.optional(v.string()),
        metadata__failed_distance__gte: v.optional(v.string()),
        metadata__failed_distance__lt: v.optional(v.string()),
        metadata__failed_distance__lte: v.optional(v.string()),
        metadata__failed_duration: v.optional(v.string()),
        metadata__failed_duration__gt: v.optional(v.string()),
        metadata__failed_duration__gte: v.optional(v.string()),
        metadata__failed_duration__lt: v.optional(v.string()),
        metadata__failed_duration__lte: v.optional(v.string()),
        metadata__forms_completed_count: v.optional(v.string()),
        metadata__forms_completed_count__gt: v.optional(v.string()),
        metadata__forms_completed_count__gte: v.optional(v.string()),
        metadata__forms_completed_count__lt: v.optional(v.string()),
        metadata__forms_completed_count__lte: v.optional(v.string()),
        metadata__forms_count: v.optional(v.string()),
        metadata__forms_count__gt: v.optional(v.string()),
        metadata__forms_count__gte: v.optional(v.string()),
        metadata__forms_count__lt: v.optional(v.string()),
        metadata__forms_count__lte: v.optional(v.string()),
        metadata__last_accepted_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_accepted_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_accepted_at__gt: v.optional(v.string()),
        metadata__last_accepted_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_accepted_at__gte: v.optional(v.string()),
        metadata__last_accepted_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_accepted_at__lt: v.optional(v.string()),
        metadata__last_accepted_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_accepted_at__lte: v.optional(v.string()),
        metadata__last_accepted_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_active_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_active_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_active_at__gt: v.optional(v.string()),
        metadata__last_active_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_active_at__gte: v.optional(v.string()),
        metadata__last_active_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_active_at__lt: v.optional(v.string()),
        metadata__last_active_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_active_at__lte: v.optional(v.string()),
        metadata__last_active_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_assigned_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_assigned_at__gt: v.optional(v.string()),
        metadata__last_assigned_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__gte: v.optional(v.string()),
        metadata__last_assigned_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__lt: v.optional(v.string()),
        metadata__last_assigned_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__lte: v.optional(v.string()),
        metadata__last_assigned_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_cancelled_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_cancelled_at__gt: v.optional(v.string()),
        metadata__last_cancelled_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__gte: v.optional(v.string()),
        metadata__last_cancelled_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__lt: v.optional(v.string()),
        metadata__last_cancelled_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__lte: v.optional(v.string()),
        metadata__last_cancelled_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_completed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_completed_at__gt: v.optional(v.string()),
        metadata__last_completed_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__gte: v.optional(v.string()),
        metadata__last_completed_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__lt: v.optional(v.string()),
        metadata__last_completed_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__lte: v.optional(v.string()),
        metadata__last_completed_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_failed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_failed_at__gt: v.optional(v.string()),
        metadata__last_failed_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__gte: v.optional(v.string()),
        metadata__last_failed_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__lt: v.optional(v.string()),
        metadata__last_failed_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__lte: v.optional(v.string()),
        metadata__last_failed_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_transit_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_transit_at__gt: v.optional(v.string()),
        metadata__last_transit_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__gte: v.optional(v.string()),
        metadata__last_transit_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__lt: v.optional(v.string()),
        metadata__last_transit_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__lte: v.optional(v.string()),
        metadata__last_transit_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_unassigned_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_unassigned_at__gt: v.optional(v.string()),
        metadata__last_unassigned_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__gte: v.optional(v.string()),
        metadata__last_unassigned_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__lt: v.optional(v.string()),
        metadata__last_unassigned_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__lte: v.optional(v.string()),
        metadata__last_unassigned_at__lte_or_isnull: v.optional(v.string()),
        metadata__signatures_count: v.optional(v.string()),
        metadata__signatures_count__gt: v.optional(v.string()),
        metadata__signatures_count__gte: v.optional(v.string()),
        metadata__signatures_count__lt: v.optional(v.string()),
        metadata__signatures_count__lte: v.optional(v.string()),
        metadata__task_event_notes_count: v.optional(v.string()),
        metadata__task_event_notes_count__gt: v.optional(v.string()),
        metadata__task_event_notes_count__gte: v.optional(v.string()),
        metadata__task_event_notes_count__lt: v.optional(v.string()),
        metadata__task_event_notes_count__lte: v.optional(v.string()),
        metadata__transit_distance: v.optional(v.string()),
        metadata__transit_distance__gt: v.optional(v.string()),
        metadata__transit_distance__gte: v.optional(v.string()),
        metadata__transit_distance__lt: v.optional(v.string()),
        metadata__transit_distance__lte: v.optional(v.string()),
        metadata__transit_duration: v.optional(v.string()),
        metadata__transit_duration__gt: v.optional(v.string()),
        metadata__transit_duration__gte: v.optional(v.string()),
        metadata__transit_duration__lt: v.optional(v.string()),
        metadata__transit_duration__lte: v.optional(v.string()),
        metadata__unassigned_distance: v.optional(v.string()),
        metadata__unassigned_distance__gt: v.optional(v.string()),
        metadata__unassigned_distance__gte: v.optional(v.string()),
        metadata__unassigned_distance__lt: v.optional(v.string()),
        metadata__unassigned_distance__lte: v.optional(v.string()),
        metadata__unassigned_duration: v.optional(v.string()),
        metadata__unassigned_duration__gt: v.optional(v.string()),
        metadata__unassigned_duration__gte: v.optional(v.string()),
        metadata__unassigned_duration__lt: v.optional(v.string()),
        metadata__unassigned_duration__lte: v.optional(v.string()),
        'metafields__namespace:key': v.optional(v.string()),
        order: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        order__auto_assign: v.optional(v.string()),
        order__created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        order__created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        order__created_at__gt: v.optional(v.string()),
        order__created_at__gt_or_isnull: v.optional(v.string()),
        order__created_at__gte: v.optional(v.string()),
        order__created_at__gte_or_isnull: v.optional(v.string()),
        order__created_at__lt: v.optional(v.string()),
        order__created_at__lt_or_isnull: v.optional(v.string()),
        order__created_at__lte: v.optional(v.string()),
        order__created_at__lte_or_isnull: v.optional(v.string()),
        order__created_by: v.optional(v.string()),
        order__created_by__in: v.optional(v.string()),
        order__created_by__isnull: v.optional(v.string()),
        order__external_id: v.optional(v.string()),
        order__external_id__icontains: v.optional(v.string()),
        order__external_id__in: v.optional(v.string()),
        order__external_id__iregex: v.optional(v.string()),
        order__external_id__isnull: v.optional(v.string()),
        order__external_id__istartswith: v.optional(v.string()),
        order__external_id__search: v.optional(v.string()),
        order__in: v.optional(v.string()),
        order__orderer: v.optional(v.string()),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        order__reference: v.optional(v.string()),
        order__reference__icontains: v.optional(v.string()),
        order__reference__in: v.optional(v.string()),
        order__reference__iregex: v.optional(v.string()),
        order__reference__istartswith: v.optional(v.string()),
        order__reference__search: v.optional(v.string()),
        order_id: v.optional(v.string()),
        order_id__in: v.optional(v.string()),
        order_id__isnull: v.optional(v.string()),
        orderer: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        orderer__id: v.optional(v.string()),
        orderer__id__in: v.optional(v.string()),
        orderer__id__isnull: v.optional(v.string()),
        orderer__in: v.optional(v.string()),
        orderer__name: v.optional(v.string()),
        orderer__name__icontains: v.optional(v.string()),
        orderer_id: v.optional(v.string()),
        orderer_id__in: v.optional(v.string()),
        orderer_id__isnull: v.optional(v.string()),
        ordering: v.optional(v.string()),
        owner_id: v.optional(v.string()),
        owner_id__in: v.optional(v.string()),
        owner_id__isnull: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        position__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        position__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        position__gt: v.optional(v.string()),
        position__gt_or_isnull: v.optional(v.string()),
        position__gte: v.optional(v.string()),
        position__gte_or_isnull: v.optional(v.string()),
        position__lt: v.optional(v.string()),
        position__lt_or_isnull: v.optional(v.string()),
        position__lte: v.optional(v.string()),
        position__lte_or_isnull: v.optional(v.string()),
        previous_assignees__contained_by: v.optional(v.string()),
        previous_assignees__contains: v.optional(v.string()),
        previous_assignees__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        previous_assignees__overlap: v.optional(v.string()),
        priority: v.optional(v.string()),
        priority__gt: v.optional(v.string()),
        priority__gte: v.optional(v.string()),
        priority__in: v.optional(v.string()),
        priority__lt: v.optional(v.string()),
        priority__lte: v.optional(v.string()),
        receiver: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        receiver__in: v.optional(v.string()),
        receiver_id: v.optional(v.string()),
        receiver_id__in: v.optional(v.string()),
        receiver_id__isnull: v.optional(v.string()),
        reference: v.optional(v.string()),
        reference__icontains: v.optional(v.string()),
        reference__in: v.optional(v.string()),
        reference__iregex: v.optional(v.string()),
        reference__istartswith: v.optional(v.string()),
        reference__search: v.optional(v.string()),
        route: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        route__in: v.optional(v.string()),
        route_id: v.optional(v.string()),
        route_id__in: v.optional(v.string()),
        route_id__isnull: v.optional(v.string()),
        scheduled_time__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduled_time__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduled_time__gt: v.optional(v.string()),
        scheduled_time__gt_or_isnull: v.optional(v.string()),
        scheduled_time__gte: v.optional(v.string()),
        scheduled_time__gte_or_isnull: v.optional(v.string()),
        scheduled_time__lt: v.optional(v.string()),
        scheduled_time__lt_or_isnull: v.optional(v.string()),
        scheduled_time__lte: v.optional(v.string()),
        scheduled_time__lte_or_isnull: v.optional(v.string()),
        search: v.optional(v.string()),
        size__contained_by: v.optional(v.string()),
        size__contains: v.optional(v.string()),
        size__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        size__overlap: v.optional(v.string()),
        state: v.optional(
          v.picklist([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
          ]),
        ),
        state__in: v.optional(v.string()),
        state__in_or_isnull: v.optional(v.string()),
        state__not_in: v.optional(v.string()),
        state__not_in_or_isnull: v.optional(v.string()),
        task_import: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        task_import__in: v.optional(v.string()),
        unassignee_id: v.optional(v.string()),
        unassignee_id__in: v.optional(v.string()),
        unassignee_id__isnull: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        updated_at_delay_latest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getSignatures: oc.route({ method: 'GET', path: '/signatures/', tags: ['signatures'] }).input(
    v.object({
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      created_by: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      created_by__in: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      filename: v.optional(v.string()),
      filename__icontains: v.optional(v.string()),
      filename__iexact: v.optional(v.string()),
      filename__iregex: v.optional(v.string()),
      filename__istartswith: v.optional(v.string()),
      filename__search: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      mimetype: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      source: v.optional(v.picklist(['web', 'mobile', 'integration'])),
      task: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postSignatures: oc
    .route({ method: 'POST', path: '/signatures/', tags: ['signatures'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
        file: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        file_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        file_upload: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ writeOnly: true })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        location: v.optional(v.nullable(LocationSchema)),
        mimetype: v.pipe(v.string(), v.metadata({ readOnly: true })),
        signer: NestedContactSchema,
        source: v.optional(
          v.nullable(v.union([SourceEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        task: v.pipe(v.string(), v.url()),
        thumbnail: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  postSignaturesBatchDelete: oc
    .route({
      method: 'POST',
      path: '/signatures/batch_delete/',
      tags: ['signatures'],
      description: 'Available from version 2.4.2',
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        signatures: v.array(v.pipe(v.string(), v.url())),
      }),
    ),
  getSignaturesId: oc
    .route({ method: 'GET', path: '/signatures/{id}/', tags: ['signatures'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  deleteSignaturesId: oc
    .route({
      method: 'DELETE',
      path: '/signatures/{id}/',
      tags: ['signatures'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getSms: oc.route({ method: 'GET', path: '/sms/', tags: ['sms'] }).input(
    v.object({
      account: v.optional(v.string()),
      alphanumeric_sender_id: v.optional(v.string()),
      alphanumeric_sender_id__icontains: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      failed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      failed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      failed_at__gt: v.optional(v.string()),
      failed_at__gt_or_isnull: v.optional(v.string()),
      failed_at__gte: v.optional(v.string()),
      failed_at__gte_or_isnull: v.optional(v.string()),
      failed_at__lt: v.optional(v.string()),
      failed_at__lt_or_isnull: v.optional(v.string()),
      failed_at__lte: v.optional(v.string()),
      failed_at__lte_or_isnull: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      id: v.optional(v.string()),
      message: v.optional(v.string()),
      message__icontains: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      phone: v.optional(v.string()),
      phone__icontains: v.optional(v.string()),
      price: v.optional(v.string()),
      price__gt: v.optional(v.string()),
      price__gte: v.optional(v.string()),
      price__lt: v.optional(v.string()),
      price__lte: v.optional(v.string()),
      provider: v.optional(v.picklist(['twilio', 'smsapi'])),
      provider__in: v.optional(v.string()),
      received_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      received_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      received_at__gt: v.optional(v.string()),
      received_at__gt_or_isnull: v.optional(v.string()),
      received_at__gte: v.optional(v.string()),
      received_at__gte_or_isnull: v.optional(v.string()),
      received_at__lt: v.optional(v.string()),
      received_at__lt_or_isnull: v.optional(v.string()),
      received_at__lte: v.optional(v.string()),
      received_at__lte_or_isnull: v.optional(v.string()),
      search: v.optional(v.string()),
      segments_count: v.optional(v.string()),
      segments_count__gt: v.optional(v.string()),
      segments_count__gte: v.optional(v.string()),
      segments_count__lt: v.optional(v.string()),
      segments_count__lte: v.optional(v.string()),
      sent_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      sent_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      sent_at__gt: v.optional(v.string()),
      sent_at__gt_or_isnull: v.optional(v.string()),
      sent_at__gte: v.optional(v.string()),
      sent_at__gte_or_isnull: v.optional(v.string()),
      sent_at__lt: v.optional(v.string()),
      sent_at__lt_or_isnull: v.optional(v.string()),
      sent_at__lte: v.optional(v.string()),
      sent_at__lte_or_isnull: v.optional(v.string()),
      state: v.optional(v.picklist(['queued', 'over_quota', 'sent', 'failed', 'received'])),
      state__in: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postSms: oc
    .route({ method: 'POST', path: '/sms/', tags: ['sms'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        alphanumeric_sender_id: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        error: v.optional(v.nullable(v.string())),
        external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        message: v.optional(v.nullable(v.string())),
        notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        phone: v.pipe(v.string(), v.maxCodePoints(128)),
        received_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        segments_count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        sent_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getSmsId: oc
    .route({ method: 'GET', path: '/sms/{id}/', tags: ['sms'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putSmsId: oc
    .route({ method: 'PUT', path: '/sms/{id}/', tags: ['sms'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        alphanumeric_sender_id: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        error: v.optional(v.nullable(v.string())),
        external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        message: v.optional(v.nullable(v.string())),
        notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        phone: v.pipe(v.string(), v.maxCodePoints(128)),
        received_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        segments_count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        sent_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  deleteSmsId: oc
    .route({
      method: 'DELETE',
      path: '/sms/{id}/',
      tags: ['sms'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchSmsId: oc
    .route({ method: 'PATCH', path: '/sms/{id}/', tags: ['sms'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        alphanumeric_sender_id: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        error: v.optional(v.nullable(v.string())),
        external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
        failed_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        message: v.optional(v.nullable(v.string())),
        notification: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        received_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        segments_count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sender: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        sent_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        state: v.optional(v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true }))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  postSmsIdResend: oc
    .route({ method: 'POST', path: '/sms/{id}/resend/', tags: ['sms'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        alphanumeric_sender_id: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        error: v.optional(v.nullable(v.string())),
        external_id: v.optional(v.pipe(v.string(), v.maxCodePoints(34))),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        message: v.optional(v.nullable(v.string())),
        notification: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        phone: v.pipe(v.string(), v.maxCodePoints(128)),
        received_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        segments_count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        sender: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        sent_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(EmailStateEnumSchema, v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getTaskAddressFeatures: oc
    .route({ method: 'GET', path: '/task_address_features/', tags: ['task_address_features'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        assignee: v.optional(v.string()),
        category: v.optional(v.picklist(['assignment', 'pick_up', 'drop_off', 'warehouse'])),
        complete_after__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_after__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_after__gt: v.optional(v.string()),
        complete_after__gt_or_isnull: v.optional(v.string()),
        complete_after__gte: v.optional(v.string()),
        complete_after__gte_or_isnull: v.optional(v.string()),
        complete_after__lt: v.optional(v.string()),
        complete_after__lt_or_isnull: v.optional(v.string()),
        complete_after__lte: v.optional(v.string()),
        complete_after__lte_or_isnull: v.optional(v.string()),
        complete_before__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_before__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_before__gt: v.optional(v.string()),
        complete_before__gt_or_isnull: v.optional(v.string()),
        complete_before__gte: v.optional(v.string()),
        complete_before__gte_or_isnull: v.optional(v.string()),
        complete_before__lt: v.optional(v.string()),
        complete_before__lt_or_isnull: v.optional(v.string()),
        complete_before__lte: v.optional(v.string()),
        complete_before__lte_or_isnull: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        owner: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        position__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        position__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        position__gt: v.optional(v.string()),
        position__gt_or_isnull: v.optional(v.string()),
        position__gte: v.optional(v.string()),
        position__gte_or_isnull: v.optional(v.string()),
        position__lt: v.optional(v.string()),
        position__lt_or_isnull: v.optional(v.string()),
        position__lte: v.optional(v.string()),
        position__lte_or_isnull: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  getTaskAddressFeaturesId: oc
    .route({ method: 'GET', path: '/task_address_features/{id}/', tags: ['task_address_features'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getTaskCommands: oc
    .route({ method: 'GET', path: '/task_commands/', tags: ['task_commands'] })
    .input(
      v.object({
        accepted_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        accepted_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        accepted_at__gt: v.optional(v.string()),
        accepted_at__gt_or_isnull: v.optional(v.string()),
        accepted_at__gte: v.optional(v.string()),
        accepted_at__gte_or_isnull: v.optional(v.string()),
        accepted_at__lt: v.optional(v.string()),
        accepted_at__lt_or_isnull: v.optional(v.string()),
        accepted_at__lte: v.optional(v.string()),
        accepted_at__lte_or_isnull: v.optional(v.string()),
        action: v.optional(
          v.picklist([
            'update',
            'reassign',
            'assign',
            'accept',
            'unaccept',
            'reject',
            'unassign',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
          ]),
        ),
        assignee: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        rejected_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        rejected_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        rejected_at__gt: v.optional(v.string()),
        rejected_at__gt_or_isnull: v.optional(v.string()),
        rejected_at__gte: v.optional(v.string()),
        rejected_at__gte_or_isnull: v.optional(v.string()),
        rejected_at__lt: v.optional(v.string()),
        rejected_at__lt_or_isnull: v.optional(v.string()),
        rejected_at__lte: v.optional(v.string()),
        rejected_at__lte_or_isnull: v.optional(v.string()),
        state: v.optional(v.picklist(['pending', 'accepted', 'rejected'])),
        task: v.optional(v.string()),
        task__account: v.optional(v.string()),
        time: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    ),
  postTaskCommands: oc
    .route({ method: 'POST', path: '/task_commands/', tags: ['task_commands'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        accepted_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        account: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        action: ActionEnumSchema,
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        error_message: v.optional(v.string()),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.pipe(v.string(), v.description('Task command notes'))),
        rejected_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        state: v.optional(TaskCommandStateEnumSchema),
        task: v.pipe(v.string(), v.url()),
        task_data: v.optional(TaskCommandTaskDataSchema),
        time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getTaskCommandsId: oc
    .route({ method: 'GET', path: '/task_commands/{id}/', tags: ['task_commands'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putTaskCommandsId: oc
    .route({ method: 'PUT', path: '/task_commands/{id}/', tags: ['task_commands'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        accepted_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        account: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        action: ActionEnumSchema,
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        error_message: v.optional(v.string()),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.pipe(v.string(), v.description('Task command notes'))),
        rejected_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        state: v.optional(TaskCommandStateEnumSchema),
        task: v.pipe(v.string(), v.url()),
        task_data: v.optional(TaskCommandTaskDataSchema),
        time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getTaskEventTracks: oc
    .route({ method: 'GET', path: '/task_event_tracks/', tags: ['task_event_tracks'] })
    .input(
      v.object({
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        assignee__in: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        event: v.optional(
          v.picklist([
            'create',
            'assign',
            'unassign',
            'reject',
            'accept',
            'unaccept',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
            'updated',
          ]),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        from_state: v.optional(
          v.picklist([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
            'away',
            'near',
          ]),
        ),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        task: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        task__in: v.optional(v.string()),
        to_state: v.optional(
          v.picklist([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
            'away',
            'near',
          ]),
        ),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        user: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        user__in: v.optional(v.string()),
      }),
    ),
  getTaskEventTracksId: oc
    .route({ method: 'GET', path: '/task_event_tracks/{id}/', tags: ['task_event_tracks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getTaskEvents: oc
    .route({
      method: 'GET',
      path: '/task_events/',
      tags: ['task_events'],
      description:
        'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
    })
    .input(
      v.object({
        assignee: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        event: v.optional(
          v.picklist([
            'create',
            'assign',
            'unassign',
            'reject',
            'accept',
            'unaccept',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
            'updated',
          ]),
        ),
        event__in: v.optional(v.string()),
        field: v.optional(v.picklist(['', 'state', 'assignee_proximity'])),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        from_state: v.optional(
          v.picklist([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
            'away',
            'near',
          ]),
        ),
        from_state__in: v.optional(v.string()),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        task: v.optional(v.string()),
        task__account: v.optional(v.string()),
        to_state: v.optional(
          v.picklist([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
            'away',
            'near',
          ]),
        ),
        to_state__in: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    ),
  getTaskEventsId: oc
    .route({
      method: 'GET',
      path: '/task_events/{id}/',
      tags: ['task_events'],
      description:
        'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getTaskExports: oc
    .route({
      method: 'GET',
      path: '/task_exports/',
      tags: ['task_exports'],
      description:
        "This view has multiple renderer classes available: `json` and `xlsx`. In order to export the data as an excel file, just set query argument `format` to `xlsx`.When downloading `xlsx` format, use Accept header `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet; version=...`\n\nThe user can request what fields and in what order will be rendered using query argument `fields`. This is a comma separated list of field names used in the API. Available fields are visible in the example.\nAlso metafields can be added to the response. For this just add them as fields, using structure `metafields__{metafield.namespace}:{metafield.key}`. \n\nWhen exporting to **excel**, the column names may be changed based on account metafield names or pre-defined field name and width mapping.\n\nChanges in version 2.2.1:\n * field names have been updated to reflect the Task fields schema and filters.\n * Invalid fields in fields request will return a ValidationError.\n * Account filter is required.\n * AccountRole display name is annotated to user objects.\n * 'task_event_notes' is dropped.\n * 'contact_phone' and 'contact_email' is replaced with 'contact_phones' and 'contact_emails'.\n",
    })
    .input(
      v.object({
        account: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        account__in: v.optional(v.string()),
        address__apartment_number: v.optional(v.string()),
        address__apartment_number__icontains: v.optional(v.string()),
        address__apartment_number__in: v.optional(v.string()),
        address__apartment_number__iregex: v.optional(v.string()),
        address__apartment_number__istartswith: v.optional(v.string()),
        address__apartment_number__search: v.optional(v.string()),
        address__city: v.optional(v.string()),
        address__city__icontains: v.optional(v.string()),
        address__city__in: v.optional(v.string()),
        address__city__iregex: v.optional(v.string()),
        address__city__istartswith: v.optional(v.string()),
        address__city__search: v.optional(v.string()),
        address__country: v.optional(v.string()),
        address__country__icontains: v.optional(v.string()),
        address__country__in: v.optional(v.string()),
        address__country__iregex: v.optional(v.string()),
        address__country__istartswith: v.optional(v.string()),
        address__country__search: v.optional(v.string()),
        address__country_code: v.optional(v.string()),
        address__country_code__icontains: v.optional(v.string()),
        address__country_code__in: v.optional(v.string()),
        address__country_code__iregex: v.optional(v.string()),
        address__country_code__istartswith: v.optional(v.string()),
        address__country_code__search: v.optional(v.string()),
        address__formatted_address: v.optional(v.string()),
        address__formatted_address__icontains: v.optional(v.string()),
        address__formatted_address__in: v.optional(v.string()),
        address__formatted_address__iregex: v.optional(v.string()),
        address__formatted_address__istartswith: v.optional(v.string()),
        address__formatted_address__search: v.optional(v.string()),
        address__geocode_failed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocode_failed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocode_failed_at__gt: v.optional(v.string()),
        address__geocode_failed_at__gt_or_isnull: v.optional(v.string()),
        address__geocode_failed_at__gte: v.optional(v.string()),
        address__geocode_failed_at__gte_or_isnull: v.optional(v.string()),
        address__geocode_failed_at__lt: v.optional(v.string()),
        address__geocode_failed_at__lt_or_isnull: v.optional(v.string()),
        address__geocode_failed_at__lte: v.optional(v.string()),
        address__geocode_failed_at__lte_or_isnull: v.optional(v.string()),
        address__geocoded_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocoded_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        address__geocoded_at__gt: v.optional(v.string()),
        address__geocoded_at__gt_or_isnull: v.optional(v.string()),
        address__geocoded_at__gte: v.optional(v.string()),
        address__geocoded_at__gte_or_isnull: v.optional(v.string()),
        address__geocoded_at__lt: v.optional(v.string()),
        address__geocoded_at__lt_or_isnull: v.optional(v.string()),
        address__geocoded_at__lte: v.optional(v.string()),
        address__geocoded_at__lte_or_isnull: v.optional(v.string()),
        address__google_place_id: v.optional(v.string()),
        address__google_place_id__icontains: v.optional(v.string()),
        address__google_place_id__in: v.optional(v.string()),
        address__google_place_id__iregex: v.optional(v.string()),
        address__google_place_id__istartswith: v.optional(v.string()),
        address__google_place_id__search: v.optional(v.string()),
        address__house_number: v.optional(v.string()),
        address__house_number__icontains: v.optional(v.string()),
        address__house_number__in: v.optional(v.string()),
        address__house_number__iregex: v.optional(v.string()),
        address__house_number__istartswith: v.optional(v.string()),
        address__house_number__search: v.optional(v.string()),
        address__point_of_interest: v.optional(v.string()),
        address__point_of_interest__icontains: v.optional(v.string()),
        address__point_of_interest__in: v.optional(v.string()),
        address__point_of_interest__iregex: v.optional(v.string()),
        address__point_of_interest__istartswith: v.optional(v.string()),
        address__point_of_interest__search: v.optional(v.string()),
        address__postal_code: v.optional(v.string()),
        address__postal_code__icontains: v.optional(v.string()),
        address__postal_code__in: v.optional(v.string()),
        address__postal_code__iregex: v.optional(v.string()),
        address__postal_code__istartswith: v.optional(v.string()),
        address__postal_code__search: v.optional(v.string()),
        address__raw_address: v.optional(v.string()),
        address__raw_address__icontains: v.optional(v.string()),
        address__raw_address__in: v.optional(v.string()),
        address__raw_address__iregex: v.optional(v.string()),
        address__raw_address__istartswith: v.optional(v.string()),
        address__raw_address__search: v.optional(v.string()),
        address__state: v.optional(v.string()),
        address__state__icontains: v.optional(v.string()),
        address__state__in: v.optional(v.string()),
        address__state__iregex: v.optional(v.string()),
        address__state__istartswith: v.optional(v.string()),
        address__state__search: v.optional(v.string()),
        address__street: v.optional(v.string()),
        address__street__icontains: v.optional(v.string()),
        address__street__in: v.optional(v.string()),
        address__street__iregex: v.optional(v.string()),
        address__street__istartswith: v.optional(v.string()),
        address__street__search: v.optional(v.string()),
        address_data: v.optional(v.string()),
        address_id: v.optional(v.string()),
        address_id__in: v.optional(v.string()),
        address_id__isnull: v.optional(v.string()),
        assignee: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        assignee__email: v.optional(v.string()),
        assignee__email__icontains: v.optional(v.string()),
        assignee__email__iregex: v.optional(v.string()),
        assignee__email__isnull: v.optional(v.string()),
        assignee__email__istartswith: v.optional(v.string()),
        assignee__email__search: v.optional(v.string()),
        assignee__first_name: v.optional(v.string()),
        assignee__first_name__icontains: v.optional(v.string()),
        assignee__first_name__iregex: v.optional(v.string()),
        assignee__first_name__isnull: v.optional(v.string()),
        assignee__first_name__istartswith: v.optional(v.string()),
        assignee__first_name__search: v.optional(v.string()),
        assignee__in: v.optional(v.string()),
        assignee__last_name: v.optional(v.string()),
        assignee__last_name__icontains: v.optional(v.string()),
        assignee__last_name__iregex: v.optional(v.string()),
        assignee__last_name__isnull: v.optional(v.string()),
        assignee__last_name__istartswith: v.optional(v.string()),
        assignee__last_name__search: v.optional(v.string()),
        assignee__phone: v.optional(v.string()),
        assignee__phone__icontains: v.optional(v.string()),
        assignee__phone__iregex: v.optional(v.string()),
        assignee__phone__isnull: v.optional(v.string()),
        assignee__phone__istartswith: v.optional(v.string()),
        assignee__phone__search: v.optional(v.string()),
        assignee_id: v.optional(v.string()),
        assignee_id__in: v.optional(v.string()),
        assignee_id__isnull: v.optional(v.string()),
        assignee_proximity: v.optional(v.picklist(['away', 'near'])),
        assignee_proximity__in: v.optional(v.string()),
        barcodes__contained_by: v.optional(v.string()),
        barcodes__contains: v.optional(v.string()),
        barcodes__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        barcodes__overlap: v.optional(v.string()),
        cancelled_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        cancelled_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        cancelled_at__gt: v.optional(v.string()),
        cancelled_at__gt_or_isnull: v.optional(v.string()),
        cancelled_at__gte: v.optional(v.string()),
        cancelled_at__gte_or_isnull: v.optional(v.string()),
        cancelled_at__lt: v.optional(v.string()),
        cancelled_at__lt_or_isnull: v.optional(v.string()),
        cancelled_at__lte: v.optional(v.string()),
        cancelled_at__lte_or_isnull: v.optional(v.string()),
        category: v.optional(v.picklist(['assignment', 'pick_up', 'drop_off', 'warehouse'])),
        category__in: v.optional(v.string()),
        complete_after__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_after__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_after__gt: v.optional(v.string()),
        complete_after__gt_or_isnull: v.optional(v.string()),
        complete_after__gte: v.optional(v.string()),
        complete_after__gte_or_isnull: v.optional(v.string()),
        complete_after__lt: v.optional(v.string()),
        complete_after__lt_or_isnull: v.optional(v.string()),
        complete_after__lte: v.optional(v.string()),
        complete_after__lte_or_isnull: v.optional(v.string()),
        complete_before__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_before__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        complete_before__gt: v.optional(v.string()),
        complete_before__gt_or_isnull: v.optional(v.string()),
        complete_before__gte: v.optional(v.string()),
        complete_before__gte_or_isnull: v.optional(v.string()),
        complete_before__lt: v.optional(v.string()),
        complete_before__lt_or_isnull: v.optional(v.string()),
        complete_before__lte: v.optional(v.string()),
        complete_before__lte_or_isnull: v.optional(v.string()),
        completed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        completed_at__gt: v.optional(v.string()),
        completed_at__gt_or_isnull: v.optional(v.string()),
        completed_at__gte: v.optional(v.string()),
        completed_at__gte_or_isnull: v.optional(v.string()),
        completed_at__lt: v.optional(v.string()),
        completed_at__lt_or_isnull: v.optional(v.string()),
        completed_at__lte: v.optional(v.string()),
        completed_at__lte_or_isnull: v.optional(v.string()),
        contact__company__icontains: v.optional(v.string()),
        contact__company__in: v.optional(v.string()),
        contact__company__iregex: v.optional(v.string()),
        contact__company__istartswith: v.optional(v.string()),
        contact__company__search: v.optional(v.string()),
        contact__email: v.optional(v.string()),
        contact__email__icontains: v.optional(v.string()),
        contact__email__in: v.optional(v.string()),
        contact__email__iregex: v.optional(v.string()),
        contact__email__istartswith: v.optional(v.string()),
        contact__email__search: v.optional(v.string()),
        contact__emails__contained_by: v.optional(v.string()),
        contact__emails__contains: v.optional(v.string()),
        contact__emails__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__emails__overlap: v.optional(v.string()),
        contact__name: v.optional(v.string()),
        contact__name__icontains: v.optional(v.string()),
        contact__name__in: v.optional(v.string()),
        contact__name__iregex: v.optional(v.string()),
        contact__name__istartswith: v.optional(v.string()),
        contact__name__search: v.optional(v.string()),
        contact__notes: v.optional(v.string()),
        contact__notes__icontains: v.optional(v.string()),
        contact__notes__in: v.optional(v.string()),
        contact__notes__iregex: v.optional(v.string()),
        contact__notes__istartswith: v.optional(v.string()),
        contact__notes__search: v.optional(v.string()),
        contact__phone: v.optional(v.string()),
        contact__phone__icontains: v.optional(v.string()),
        contact__phone__in: v.optional(v.string()),
        contact__phone__iregex: v.optional(v.string()),
        contact__phone__istartswith: v.optional(v.string()),
        contact__phone__search: v.optional(v.string()),
        contact__phones__contained_by: v.optional(v.string()),
        contact__phones__contains: v.optional(v.string()),
        contact__phones__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        contact__phones__overlap: v.optional(v.string()),
        contact_data: v.optional(v.string()),
        contact_id: v.optional(v.string()),
        contact_id__in: v.optional(v.string()),
        contact_id__isnull: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        created_by: v.optional(v.string()),
        created_by__in: v.optional(v.string()),
        created_by__isnull: v.optional(v.string()),
        description: v.optional(v.string()),
        description__icontains: v.optional(v.string()),
        description__iregex: v.optional(v.string()),
        description__istartswith: v.optional(v.string()),
        description__search: v.optional(v.string()),
        duration: v.optional(v.string()),
        duration__gt: v.optional(v.string()),
        duration__gte: v.optional(v.string()),
        duration__lt: v.optional(v.string()),
        duration__lte: v.optional(v.string()),
        external_id: v.optional(v.string()),
        external_id__icontains: v.optional(v.string()),
        external_id__in: v.optional(v.string()),
        external_id__iregex: v.optional(v.string()),
        external_id__isnull: v.optional(v.string()),
        external_id__istartswith: v.optional(v.string()),
        external_id__search: v.optional(v.string()),
        fields: v.optional(v.string()),
        format: v.optional(v.optional(v.picklist(['json', 'xlsx']), 'json')),
        id: v.optional(v.string()),
        id__in: v.optional(v.string()),
        is_optimal: v.optional(v.string()),
        is_optimal__isnull: v.optional(v.string()),
        metadata__accepted_distance: v.optional(v.string()),
        metadata__accepted_distance__gt: v.optional(v.string()),
        metadata__accepted_distance__gte: v.optional(v.string()),
        metadata__accepted_distance__lt: v.optional(v.string()),
        metadata__accepted_distance__lte: v.optional(v.string()),
        metadata__accepted_duration: v.optional(v.string()),
        metadata__accepted_duration__gt: v.optional(v.string()),
        metadata__accepted_duration__gte: v.optional(v.string()),
        metadata__accepted_duration__lt: v.optional(v.string()),
        metadata__accepted_duration__lte: v.optional(v.string()),
        metadata__active_distance: v.optional(v.string()),
        metadata__active_distance__gt: v.optional(v.string()),
        metadata__active_distance__gte: v.optional(v.string()),
        metadata__active_distance__lt: v.optional(v.string()),
        metadata__active_distance__lte: v.optional(v.string()),
        metadata__active_duration: v.optional(v.string()),
        metadata__active_duration__gt: v.optional(v.string()),
        metadata__active_duration__gte: v.optional(v.string()),
        metadata__active_duration__lt: v.optional(v.string()),
        metadata__active_duration__lte: v.optional(v.string()),
        metadata__assigned_distance: v.optional(v.string()),
        metadata__assigned_distance__gt: v.optional(v.string()),
        metadata__assigned_distance__gte: v.optional(v.string()),
        metadata__assigned_distance__lt: v.optional(v.string()),
        metadata__assigned_distance__lte: v.optional(v.string()),
        metadata__assigned_duration: v.optional(v.string()),
        metadata__assigned_duration__gt: v.optional(v.string()),
        metadata__assigned_duration__gte: v.optional(v.string()),
        metadata__assigned_duration__lt: v.optional(v.string()),
        metadata__assigned_duration__lte: v.optional(v.string()),
        metadata__cancelled_distance: v.optional(v.string()),
        metadata__cancelled_distance__gt: v.optional(v.string()),
        metadata__cancelled_distance__gte: v.optional(v.string()),
        metadata__cancelled_distance__lt: v.optional(v.string()),
        metadata__cancelled_distance__lte: v.optional(v.string()),
        metadata__cancelled_duration: v.optional(v.string()),
        metadata__cancelled_duration__gt: v.optional(v.string()),
        metadata__cancelled_duration__gte: v.optional(v.string()),
        metadata__cancelled_duration__lt: v.optional(v.string()),
        metadata__cancelled_duration__lte: v.optional(v.string()),
        metadata__completed_distance: v.optional(v.string()),
        metadata__completed_distance__gt: v.optional(v.string()),
        metadata__completed_distance__gte: v.optional(v.string()),
        metadata__completed_distance__lt: v.optional(v.string()),
        metadata__completed_distance__lte: v.optional(v.string()),
        metadata__completed_duration: v.optional(v.string()),
        metadata__completed_duration__gt: v.optional(v.string()),
        metadata__completed_duration__gte: v.optional(v.string()),
        metadata__completed_duration__lt: v.optional(v.string()),
        metadata__completed_duration__lte: v.optional(v.string()),
        metadata__documents_count: v.optional(v.string()),
        metadata__documents_count__gt: v.optional(v.string()),
        metadata__documents_count__gte: v.optional(v.string()),
        metadata__documents_count__lt: v.optional(v.string()),
        metadata__documents_count__lte: v.optional(v.string()),
        metadata__events_count: v.optional(v.string()),
        metadata__events_count__gt: v.optional(v.string()),
        metadata__events_count__gte: v.optional(v.string()),
        metadata__events_count__lt: v.optional(v.string()),
        metadata__events_count__lte: v.optional(v.string()),
        metadata__failed_distance: v.optional(v.string()),
        metadata__failed_distance__gt: v.optional(v.string()),
        metadata__failed_distance__gte: v.optional(v.string()),
        metadata__failed_distance__lt: v.optional(v.string()),
        metadata__failed_distance__lte: v.optional(v.string()),
        metadata__failed_duration: v.optional(v.string()),
        metadata__failed_duration__gt: v.optional(v.string()),
        metadata__failed_duration__gte: v.optional(v.string()),
        metadata__failed_duration__lt: v.optional(v.string()),
        metadata__failed_duration__lte: v.optional(v.string()),
        metadata__forms_completed_count: v.optional(v.string()),
        metadata__forms_completed_count__gt: v.optional(v.string()),
        metadata__forms_completed_count__gte: v.optional(v.string()),
        metadata__forms_completed_count__lt: v.optional(v.string()),
        metadata__forms_completed_count__lte: v.optional(v.string()),
        metadata__forms_count: v.optional(v.string()),
        metadata__forms_count__gt: v.optional(v.string()),
        metadata__forms_count__gte: v.optional(v.string()),
        metadata__forms_count__lt: v.optional(v.string()),
        metadata__forms_count__lte: v.optional(v.string()),
        metadata__last_accepted_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_accepted_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_accepted_at__gt: v.optional(v.string()),
        metadata__last_accepted_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_accepted_at__gte: v.optional(v.string()),
        metadata__last_accepted_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_accepted_at__lt: v.optional(v.string()),
        metadata__last_accepted_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_accepted_at__lte: v.optional(v.string()),
        metadata__last_accepted_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_active_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_active_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_active_at__gt: v.optional(v.string()),
        metadata__last_active_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_active_at__gte: v.optional(v.string()),
        metadata__last_active_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_active_at__lt: v.optional(v.string()),
        metadata__last_active_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_active_at__lte: v.optional(v.string()),
        metadata__last_active_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_assigned_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_assigned_at__gt: v.optional(v.string()),
        metadata__last_assigned_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__gte: v.optional(v.string()),
        metadata__last_assigned_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__lt: v.optional(v.string()),
        metadata__last_assigned_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_assigned_at__lte: v.optional(v.string()),
        metadata__last_assigned_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_cancelled_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_cancelled_at__gt: v.optional(v.string()),
        metadata__last_cancelled_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__gte: v.optional(v.string()),
        metadata__last_cancelled_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__lt: v.optional(v.string()),
        metadata__last_cancelled_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_cancelled_at__lte: v.optional(v.string()),
        metadata__last_cancelled_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_completed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_completed_at__gt: v.optional(v.string()),
        metadata__last_completed_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__gte: v.optional(v.string()),
        metadata__last_completed_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__lt: v.optional(v.string()),
        metadata__last_completed_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_completed_at__lte: v.optional(v.string()),
        metadata__last_completed_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_failed_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_failed_at__gt: v.optional(v.string()),
        metadata__last_failed_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__gte: v.optional(v.string()),
        metadata__last_failed_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__lt: v.optional(v.string()),
        metadata__last_failed_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_failed_at__lte: v.optional(v.string()),
        metadata__last_failed_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_transit_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_transit_at__gt: v.optional(v.string()),
        metadata__last_transit_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__gte: v.optional(v.string()),
        metadata__last_transit_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__lt: v.optional(v.string()),
        metadata__last_transit_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_transit_at__lte: v.optional(v.string()),
        metadata__last_transit_at__lte_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_unassigned_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        metadata__last_unassigned_at__gt: v.optional(v.string()),
        metadata__last_unassigned_at__gt_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__gte: v.optional(v.string()),
        metadata__last_unassigned_at__gte_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__lt: v.optional(v.string()),
        metadata__last_unassigned_at__lt_or_isnull: v.optional(v.string()),
        metadata__last_unassigned_at__lte: v.optional(v.string()),
        metadata__last_unassigned_at__lte_or_isnull: v.optional(v.string()),
        metadata__signatures_count: v.optional(v.string()),
        metadata__signatures_count__gt: v.optional(v.string()),
        metadata__signatures_count__gte: v.optional(v.string()),
        metadata__signatures_count__lt: v.optional(v.string()),
        metadata__signatures_count__lte: v.optional(v.string()),
        metadata__task_event_notes_count: v.optional(v.string()),
        metadata__task_event_notes_count__gt: v.optional(v.string()),
        metadata__task_event_notes_count__gte: v.optional(v.string()),
        metadata__task_event_notes_count__lt: v.optional(v.string()),
        metadata__task_event_notes_count__lte: v.optional(v.string()),
        metadata__transit_distance: v.optional(v.string()),
        metadata__transit_distance__gt: v.optional(v.string()),
        metadata__transit_distance__gte: v.optional(v.string()),
        metadata__transit_distance__lt: v.optional(v.string()),
        metadata__transit_distance__lte: v.optional(v.string()),
        metadata__transit_duration: v.optional(v.string()),
        metadata__transit_duration__gt: v.optional(v.string()),
        metadata__transit_duration__gte: v.optional(v.string()),
        metadata__transit_duration__lt: v.optional(v.string()),
        metadata__transit_duration__lte: v.optional(v.string()),
        metadata__unassigned_distance: v.optional(v.string()),
        metadata__unassigned_distance__gt: v.optional(v.string()),
        metadata__unassigned_distance__gte: v.optional(v.string()),
        metadata__unassigned_distance__lt: v.optional(v.string()),
        metadata__unassigned_distance__lte: v.optional(v.string()),
        metadata__unassigned_duration: v.optional(v.string()),
        metadata__unassigned_duration__gt: v.optional(v.string()),
        metadata__unassigned_duration__gte: v.optional(v.string()),
        metadata__unassigned_duration__lt: v.optional(v.string()),
        metadata__unassigned_duration__lte: v.optional(v.string()),
        'metafields__namespace:key': v.optional(v.string()),
        order: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        order__auto_assign: v.optional(v.string()),
        order__created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        order__created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        order__created_at__gt: v.optional(v.string()),
        order__created_at__gt_or_isnull: v.optional(v.string()),
        order__created_at__gte: v.optional(v.string()),
        order__created_at__gte_or_isnull: v.optional(v.string()),
        order__created_at__lt: v.optional(v.string()),
        order__created_at__lt_or_isnull: v.optional(v.string()),
        order__created_at__lte: v.optional(v.string()),
        order__created_at__lte_or_isnull: v.optional(v.string()),
        order__created_by: v.optional(v.string()),
        order__created_by__in: v.optional(v.string()),
        order__created_by__isnull: v.optional(v.string()),
        order__external_id: v.optional(v.string()),
        order__external_id__icontains: v.optional(v.string()),
        order__external_id__in: v.optional(v.string()),
        order__external_id__iregex: v.optional(v.string()),
        order__external_id__isnull: v.optional(v.string()),
        order__external_id__istartswith: v.optional(v.string()),
        order__external_id__search: v.optional(v.string()),
        order__in: v.optional(v.string()),
        order__orderer: v.optional(v.string()),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        order__reference: v.optional(v.string()),
        order__reference__icontains: v.optional(v.string()),
        order__reference__in: v.optional(v.string()),
        order__reference__iregex: v.optional(v.string()),
        order__reference__istartswith: v.optional(v.string()),
        order__reference__search: v.optional(v.string()),
        order_id: v.optional(v.string()),
        order_id__in: v.optional(v.string()),
        order_id__isnull: v.optional(v.string()),
        orderer: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        orderer__id: v.optional(v.string()),
        orderer__id__in: v.optional(v.string()),
        orderer__id__isnull: v.optional(v.string()),
        orderer__in: v.optional(v.string()),
        orderer__name: v.optional(v.string()),
        orderer__name__icontains: v.optional(v.string()),
        orderer_id: v.optional(v.string()),
        orderer_id__in: v.optional(v.string()),
        orderer_id__isnull: v.optional(v.string()),
        ordering: v.optional(v.string()),
        owner_id: v.optional(v.string()),
        owner_id__in: v.optional(v.string()),
        owner_id__isnull: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        position__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        position__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        position__gt: v.optional(v.string()),
        position__gt_or_isnull: v.optional(v.string()),
        position__gte: v.optional(v.string()),
        position__gte_or_isnull: v.optional(v.string()),
        position__lt: v.optional(v.string()),
        position__lt_or_isnull: v.optional(v.string()),
        position__lte: v.optional(v.string()),
        position__lte_or_isnull: v.optional(v.string()),
        previous_assignees__contained_by: v.optional(v.string()),
        previous_assignees__contains: v.optional(v.string()),
        previous_assignees__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        previous_assignees__overlap: v.optional(v.string()),
        priority: v.optional(v.string()),
        priority__gt: v.optional(v.string()),
        priority__gte: v.optional(v.string()),
        priority__in: v.optional(v.string()),
        priority__lt: v.optional(v.string()),
        priority__lte: v.optional(v.string()),
        receiver: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        receiver__in: v.optional(v.string()),
        receiver_id: v.optional(v.string()),
        receiver_id__in: v.optional(v.string()),
        receiver_id__isnull: v.optional(v.string()),
        reference: v.optional(v.string()),
        reference__icontains: v.optional(v.string()),
        reference__in: v.optional(v.string()),
        reference__iregex: v.optional(v.string()),
        reference__istartswith: v.optional(v.string()),
        reference__search: v.optional(v.string()),
        route: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        route__in: v.optional(v.string()),
        route_id: v.optional(v.string()),
        route_id__in: v.optional(v.string()),
        route_id__isnull: v.optional(v.string()),
        scheduled_time__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduled_time__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduled_time__gt: v.optional(v.string()),
        scheduled_time__gt_or_isnull: v.optional(v.string()),
        scheduled_time__gte: v.optional(v.string()),
        scheduled_time__gte_or_isnull: v.optional(v.string()),
        scheduled_time__lt: v.optional(v.string()),
        scheduled_time__lt_or_isnull: v.optional(v.string()),
        scheduled_time__lte: v.optional(v.string()),
        scheduled_time__lte_or_isnull: v.optional(v.string()),
        search: v.optional(v.string()),
        size__contained_by: v.optional(v.string()),
        size__contains: v.optional(v.string()),
        size__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        size__overlap: v.optional(v.string()),
        state: v.optional(
          v.picklist([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
          ]),
        ),
        state__in: v.optional(v.string()),
        state__in_or_isnull: v.optional(v.string()),
        state__not_in: v.optional(v.string()),
        state__not_in_or_isnull: v.optional(v.string()),
        task_import: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        task_import__in: v.optional(v.string()),
        unassignee_id: v.optional(v.string()),
        unassignee_id__in: v.optional(v.string()),
        unassignee_id__isnull: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        updated_at_delay_latest: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getTaskForms: oc.route({ method: 'GET', path: '/task_forms/', tags: ['task_forms'] }).input(
    v.object({
      completed: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      task: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postTaskForms: oc
    .route({ method: 'POST', path: '/task_forms/', tags: ['task_forms'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        completed: v.optional(v.boolean()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        link: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        name: v.pipe(v.string(), v.maxCodePoints(50)),
        pdf_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        task: v.pipe(v.string(), v.url()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        view_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
      }),
    ),
  getTaskFormsId: oc
    .route({ method: 'GET', path: '/task_forms/{id}/', tags: ['task_forms'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putTaskFormsId: oc
    .route({ method: 'PUT', path: '/task_forms/{id}/', tags: ['task_forms'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        completed: v.optional(v.boolean()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        edit_url: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        link: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        name: v.pipe(v.string(), v.maxCodePoints(50)),
        pdf_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        task: v.pipe(v.string(), v.url()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        view_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
      }),
    ),
  deleteTaskFormsId: oc
    .route({
      method: 'DELETE',
      path: '/task_forms/{id}/',
      tags: ['task_forms'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchTaskFormsId: oc
    .route({ method: 'PATCH', path: '/task_forms/{id}/', tags: ['task_forms'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        completed: v.optional(v.boolean()),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        edit_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        link: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
        pdf_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        task: v.optional(v.pipe(v.string(), v.url())),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        view_url: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
      }),
    ),
  getTaskImport: oc.route({ method: 'GET', path: '/task_import/', tags: ['task_import'] }).input(
    v.object({
      account: v.optional(v.string()),
      completed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      completed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      completed_at__gt: v.optional(v.string()),
      completed_at__gt_or_isnull: v.optional(v.string()),
      completed_at__gte: v.optional(v.string()),
      completed_at__gte_or_isnull: v.optional(v.string()),
      completed_at__lt: v.optional(v.string()),
      completed_at__lt_or_isnull: v.optional(v.string()),
      completed_at__lte: v.optional(v.string()),
      completed_at__lte_or_isnull: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      failed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      failed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      failed_at__gt: v.optional(v.string()),
      failed_at__gt_or_isnull: v.optional(v.string()),
      failed_at__gte: v.optional(v.string()),
      failed_at__gte_or_isnull: v.optional(v.string()),
      failed_at__lt: v.optional(v.string()),
      failed_at__lt_or_isnull: v.optional(v.string()),
      failed_at__lte: v.optional(v.string()),
      failed_at__lte_or_isnull: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      started_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      started_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      started_at__gt: v.optional(v.string()),
      started_at__gt_or_isnull: v.optional(v.string()),
      started_at__gte: v.optional(v.string()),
      started_at__gte_or_isnull: v.optional(v.string()),
      started_at__lt: v.optional(v.string()),
      started_at__lt_or_isnull: v.optional(v.string()),
      started_at__lte: v.optional(v.string()),
      started_at__lte_or_isnull: v.optional(v.string()),
      state: v.optional(v.picklist(['pending', 'started', 'completed', 'failed'])),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postTaskImport: oc
    .route({ method: 'POST', path: '/task_import/', tags: ['task_import'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        assignees: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
        celery_task_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(50)))),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        errors: v.optional(v.record(v.string(), v.any())),
        failed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        mapping: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        started_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        state: v.pipe(TasksBackgroundImportStateEnumSchema, v.metadata({ readOnly: true })),
        tasks_created: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
        tasks_data: v.pipe(v.array(v.record(v.string(), v.any())), v.metadata({ writeOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getTaskImportId: oc
    .route({ method: 'GET', path: '/task_import/{id}/', tags: ['task_import'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getTaskImportMapping: oc
    .route({ method: 'GET', path: '/task_import_mapping/', tags: ['task_import_mapping'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        field_names__contained_by: v.optional(v.string()),
        field_names__contains: v.optional(v.string()),
        field_names__isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        field_names__overlap: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  postTaskImportMapping: oc
    .route({
      method: 'POST',
      path: '/task_import_mapping/',
      tags: ['task_import_mapping'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        field_names: v.pipe(v.array(v.string()), v.metadata({ writeOnly: true })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        lines: v.array(ImportMappingLineSchema),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getTaskImportMappingId: oc
    .route({ method: 'GET', path: '/task_import_mapping/{id}/', tags: ['task_import_mapping'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getTaskMetadatas: oc
    .route({ method: 'GET', path: '/task_metadatas/', tags: ['task_metadatas'] })
    .input(
      v.object({
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        task: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  getTaskMetadatasId: oc
    .route({ method: 'GET', path: '/task_metadatas/{id}/', tags: ['task_metadatas'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getTasks: oc.route({ method: 'GET', path: '/tasks/', tags: ['tasks'] }).input(
    v.object({
      account: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      account__in: v.optional(v.string()),
      address__apartment_number: v.optional(v.string()),
      address__apartment_number__icontains: v.optional(v.string()),
      address__apartment_number__in: v.optional(v.string()),
      address__apartment_number__iregex: v.optional(v.string()),
      address__apartment_number__istartswith: v.optional(v.string()),
      address__apartment_number__search: v.optional(v.string()),
      address__city: v.optional(v.string()),
      address__city__icontains: v.optional(v.string()),
      address__city__in: v.optional(v.string()),
      address__city__iregex: v.optional(v.string()),
      address__city__istartswith: v.optional(v.string()),
      address__city__search: v.optional(v.string()),
      address__country: v.optional(v.string()),
      address__country__icontains: v.optional(v.string()),
      address__country__in: v.optional(v.string()),
      address__country__iregex: v.optional(v.string()),
      address__country__istartswith: v.optional(v.string()),
      address__country__search: v.optional(v.string()),
      address__country_code: v.optional(v.string()),
      address__country_code__icontains: v.optional(v.string()),
      address__country_code__in: v.optional(v.string()),
      address__country_code__iregex: v.optional(v.string()),
      address__country_code__istartswith: v.optional(v.string()),
      address__country_code__search: v.optional(v.string()),
      address__formatted_address: v.optional(v.string()),
      address__formatted_address__icontains: v.optional(v.string()),
      address__formatted_address__in: v.optional(v.string()),
      address__formatted_address__iregex: v.optional(v.string()),
      address__formatted_address__istartswith: v.optional(v.string()),
      address__formatted_address__search: v.optional(v.string()),
      address__geocode_failed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      address__geocode_failed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      address__geocode_failed_at__gt: v.optional(v.string()),
      address__geocode_failed_at__gt_or_isnull: v.optional(v.string()),
      address__geocode_failed_at__gte: v.optional(v.string()),
      address__geocode_failed_at__gte_or_isnull: v.optional(v.string()),
      address__geocode_failed_at__lt: v.optional(v.string()),
      address__geocode_failed_at__lt_or_isnull: v.optional(v.string()),
      address__geocode_failed_at__lte: v.optional(v.string()),
      address__geocode_failed_at__lte_or_isnull: v.optional(v.string()),
      address__geocoded_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      address__geocoded_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      address__geocoded_at__gt: v.optional(v.string()),
      address__geocoded_at__gt_or_isnull: v.optional(v.string()),
      address__geocoded_at__gte: v.optional(v.string()),
      address__geocoded_at__gte_or_isnull: v.optional(v.string()),
      address__geocoded_at__lt: v.optional(v.string()),
      address__geocoded_at__lt_or_isnull: v.optional(v.string()),
      address__geocoded_at__lte: v.optional(v.string()),
      address__geocoded_at__lte_or_isnull: v.optional(v.string()),
      address__google_place_id: v.optional(v.string()),
      address__google_place_id__icontains: v.optional(v.string()),
      address__google_place_id__in: v.optional(v.string()),
      address__google_place_id__iregex: v.optional(v.string()),
      address__google_place_id__istartswith: v.optional(v.string()),
      address__google_place_id__search: v.optional(v.string()),
      address__house_number: v.optional(v.string()),
      address__house_number__icontains: v.optional(v.string()),
      address__house_number__in: v.optional(v.string()),
      address__house_number__iregex: v.optional(v.string()),
      address__house_number__istartswith: v.optional(v.string()),
      address__house_number__search: v.optional(v.string()),
      address__point_of_interest: v.optional(v.string()),
      address__point_of_interest__icontains: v.optional(v.string()),
      address__point_of_interest__in: v.optional(v.string()),
      address__point_of_interest__iregex: v.optional(v.string()),
      address__point_of_interest__istartswith: v.optional(v.string()),
      address__point_of_interest__search: v.optional(v.string()),
      address__postal_code: v.optional(v.string()),
      address__postal_code__icontains: v.optional(v.string()),
      address__postal_code__in: v.optional(v.string()),
      address__postal_code__iregex: v.optional(v.string()),
      address__postal_code__istartswith: v.optional(v.string()),
      address__postal_code__search: v.optional(v.string()),
      address__raw_address: v.optional(v.string()),
      address__raw_address__icontains: v.optional(v.string()),
      address__raw_address__in: v.optional(v.string()),
      address__raw_address__iregex: v.optional(v.string()),
      address__raw_address__istartswith: v.optional(v.string()),
      address__raw_address__search: v.optional(v.string()),
      address__state: v.optional(v.string()),
      address__state__icontains: v.optional(v.string()),
      address__state__in: v.optional(v.string()),
      address__state__iregex: v.optional(v.string()),
      address__state__istartswith: v.optional(v.string()),
      address__state__search: v.optional(v.string()),
      address__street: v.optional(v.string()),
      address__street__icontains: v.optional(v.string()),
      address__street__in: v.optional(v.string()),
      address__street__iregex: v.optional(v.string()),
      address__street__istartswith: v.optional(v.string()),
      address__street__search: v.optional(v.string()),
      address_data: v.optional(v.string()),
      address_id: v.optional(v.string()),
      address_id__in: v.optional(v.string()),
      address_id__isnull: v.optional(v.string()),
      assignee: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      assignee__email: v.optional(v.string()),
      assignee__email__icontains: v.optional(v.string()),
      assignee__email__iregex: v.optional(v.string()),
      assignee__email__isnull: v.optional(v.string()),
      assignee__email__istartswith: v.optional(v.string()),
      assignee__email__search: v.optional(v.string()),
      assignee__first_name: v.optional(v.string()),
      assignee__first_name__icontains: v.optional(v.string()),
      assignee__first_name__iregex: v.optional(v.string()),
      assignee__first_name__isnull: v.optional(v.string()),
      assignee__first_name__istartswith: v.optional(v.string()),
      assignee__first_name__search: v.optional(v.string()),
      assignee__in: v.optional(v.string()),
      assignee__last_name: v.optional(v.string()),
      assignee__last_name__icontains: v.optional(v.string()),
      assignee__last_name__iregex: v.optional(v.string()),
      assignee__last_name__isnull: v.optional(v.string()),
      assignee__last_name__istartswith: v.optional(v.string()),
      assignee__last_name__search: v.optional(v.string()),
      assignee__phone: v.optional(v.string()),
      assignee__phone__icontains: v.optional(v.string()),
      assignee__phone__iregex: v.optional(v.string()),
      assignee__phone__isnull: v.optional(v.string()),
      assignee__phone__istartswith: v.optional(v.string()),
      assignee__phone__search: v.optional(v.string()),
      assignee_id: v.optional(v.string()),
      assignee_id__in: v.optional(v.string()),
      assignee_id__isnull: v.optional(v.string()),
      assignee_proximity: v.optional(v.picklist(['away', 'near'])),
      assignee_proximity__in: v.optional(v.string()),
      barcodes__contained_by: v.optional(v.string()),
      barcodes__contains: v.optional(v.string()),
      barcodes__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      barcodes__overlap: v.optional(v.string()),
      cancelled_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      cancelled_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      cancelled_at__gt: v.optional(v.string()),
      cancelled_at__gt_or_isnull: v.optional(v.string()),
      cancelled_at__gte: v.optional(v.string()),
      cancelled_at__gte_or_isnull: v.optional(v.string()),
      cancelled_at__lt: v.optional(v.string()),
      cancelled_at__lt_or_isnull: v.optional(v.string()),
      cancelled_at__lte: v.optional(v.string()),
      cancelled_at__lte_or_isnull: v.optional(v.string()),
      category: v.optional(v.picklist(['assignment', 'pick_up', 'drop_off', 'warehouse'])),
      category__in: v.optional(v.string()),
      complete_after__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      complete_after__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      complete_after__gt: v.optional(v.string()),
      complete_after__gt_or_isnull: v.optional(v.string()),
      complete_after__gte: v.optional(v.string()),
      complete_after__gte_or_isnull: v.optional(v.string()),
      complete_after__lt: v.optional(v.string()),
      complete_after__lt_or_isnull: v.optional(v.string()),
      complete_after__lte: v.optional(v.string()),
      complete_after__lte_or_isnull: v.optional(v.string()),
      complete_before__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      complete_before__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      complete_before__gt: v.optional(v.string()),
      complete_before__gt_or_isnull: v.optional(v.string()),
      complete_before__gte: v.optional(v.string()),
      complete_before__gte_or_isnull: v.optional(v.string()),
      complete_before__lt: v.optional(v.string()),
      complete_before__lt_or_isnull: v.optional(v.string()),
      complete_before__lte: v.optional(v.string()),
      complete_before__lte_or_isnull: v.optional(v.string()),
      completed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      completed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      completed_at__gt: v.optional(v.string()),
      completed_at__gt_or_isnull: v.optional(v.string()),
      completed_at__gte: v.optional(v.string()),
      completed_at__gte_or_isnull: v.optional(v.string()),
      completed_at__lt: v.optional(v.string()),
      completed_at__lt_or_isnull: v.optional(v.string()),
      completed_at__lte: v.optional(v.string()),
      completed_at__lte_or_isnull: v.optional(v.string()),
      contact__company__icontains: v.optional(v.string()),
      contact__company__in: v.optional(v.string()),
      contact__company__iregex: v.optional(v.string()),
      contact__company__istartswith: v.optional(v.string()),
      contact__company__search: v.optional(v.string()),
      contact__email: v.optional(v.string()),
      contact__email__icontains: v.optional(v.string()),
      contact__email__in: v.optional(v.string()),
      contact__email__iregex: v.optional(v.string()),
      contact__email__istartswith: v.optional(v.string()),
      contact__email__search: v.optional(v.string()),
      contact__emails__contained_by: v.optional(v.string()),
      contact__emails__contains: v.optional(v.string()),
      contact__emails__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      contact__emails__overlap: v.optional(v.string()),
      contact__name: v.optional(v.string()),
      contact__name__icontains: v.optional(v.string()),
      contact__name__in: v.optional(v.string()),
      contact__name__iregex: v.optional(v.string()),
      contact__name__istartswith: v.optional(v.string()),
      contact__name__search: v.optional(v.string()),
      contact__notes: v.optional(v.string()),
      contact__notes__icontains: v.optional(v.string()),
      contact__notes__in: v.optional(v.string()),
      contact__notes__iregex: v.optional(v.string()),
      contact__notes__istartswith: v.optional(v.string()),
      contact__notes__search: v.optional(v.string()),
      contact__phone: v.optional(v.string()),
      contact__phone__icontains: v.optional(v.string()),
      contact__phone__in: v.optional(v.string()),
      contact__phone__iregex: v.optional(v.string()),
      contact__phone__istartswith: v.optional(v.string()),
      contact__phone__search: v.optional(v.string()),
      contact__phones__contained_by: v.optional(v.string()),
      contact__phones__contains: v.optional(v.string()),
      contact__phones__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      contact__phones__overlap: v.optional(v.string()),
      contact_data: v.optional(v.string()),
      contact_id: v.optional(v.string()),
      contact_id__in: v.optional(v.string()),
      contact_id__isnull: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      created_by: v.optional(v.string()),
      created_by__in: v.optional(v.string()),
      created_by__isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      description: v.optional(v.string()),
      description__icontains: v.optional(v.string()),
      description__iregex: v.optional(v.string()),
      description__istartswith: v.optional(v.string()),
      description__search: v.optional(v.string()),
      duration: v.optional(v.string()),
      duration__gt: v.optional(v.string()),
      duration__gte: v.optional(v.string()),
      duration__lt: v.optional(v.string()),
      duration__lte: v.optional(v.string()),
      external_id: v.optional(v.string()),
      external_id__icontains: v.optional(v.string()),
      external_id__in: v.optional(v.string()),
      external_id__iregex: v.optional(v.string()),
      external_id__isnull: v.optional(v.string()),
      external_id__istartswith: v.optional(v.string()),
      external_id__search: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xml'])),
      id: v.optional(v.string()),
      id__in: v.optional(v.string()),
      is_optimal: v.optional(v.string()),
      is_optimal__isnull: v.optional(v.string()),
      metadata__accepted_distance: v.optional(v.string()),
      metadata__accepted_distance__gt: v.optional(v.string()),
      metadata__accepted_distance__gte: v.optional(v.string()),
      metadata__accepted_distance__lt: v.optional(v.string()),
      metadata__accepted_distance__lte: v.optional(v.string()),
      metadata__accepted_duration: v.optional(v.string()),
      metadata__accepted_duration__gt: v.optional(v.string()),
      metadata__accepted_duration__gte: v.optional(v.string()),
      metadata__accepted_duration__lt: v.optional(v.string()),
      metadata__accepted_duration__lte: v.optional(v.string()),
      metadata__active_distance: v.optional(v.string()),
      metadata__active_distance__gt: v.optional(v.string()),
      metadata__active_distance__gte: v.optional(v.string()),
      metadata__active_distance__lt: v.optional(v.string()),
      metadata__active_distance__lte: v.optional(v.string()),
      metadata__active_duration: v.optional(v.string()),
      metadata__active_duration__gt: v.optional(v.string()),
      metadata__active_duration__gte: v.optional(v.string()),
      metadata__active_duration__lt: v.optional(v.string()),
      metadata__active_duration__lte: v.optional(v.string()),
      metadata__assigned_distance: v.optional(v.string()),
      metadata__assigned_distance__gt: v.optional(v.string()),
      metadata__assigned_distance__gte: v.optional(v.string()),
      metadata__assigned_distance__lt: v.optional(v.string()),
      metadata__assigned_distance__lte: v.optional(v.string()),
      metadata__assigned_duration: v.optional(v.string()),
      metadata__assigned_duration__gt: v.optional(v.string()),
      metadata__assigned_duration__gte: v.optional(v.string()),
      metadata__assigned_duration__lt: v.optional(v.string()),
      metadata__assigned_duration__lte: v.optional(v.string()),
      metadata__cancelled_distance: v.optional(v.string()),
      metadata__cancelled_distance__gt: v.optional(v.string()),
      metadata__cancelled_distance__gte: v.optional(v.string()),
      metadata__cancelled_distance__lt: v.optional(v.string()),
      metadata__cancelled_distance__lte: v.optional(v.string()),
      metadata__cancelled_duration: v.optional(v.string()),
      metadata__cancelled_duration__gt: v.optional(v.string()),
      metadata__cancelled_duration__gte: v.optional(v.string()),
      metadata__cancelled_duration__lt: v.optional(v.string()),
      metadata__cancelled_duration__lte: v.optional(v.string()),
      metadata__completed_distance: v.optional(v.string()),
      metadata__completed_distance__gt: v.optional(v.string()),
      metadata__completed_distance__gte: v.optional(v.string()),
      metadata__completed_distance__lt: v.optional(v.string()),
      metadata__completed_distance__lte: v.optional(v.string()),
      metadata__completed_duration: v.optional(v.string()),
      metadata__completed_duration__gt: v.optional(v.string()),
      metadata__completed_duration__gte: v.optional(v.string()),
      metadata__completed_duration__lt: v.optional(v.string()),
      metadata__completed_duration__lte: v.optional(v.string()),
      metadata__documents_count: v.optional(v.string()),
      metadata__documents_count__gt: v.optional(v.string()),
      metadata__documents_count__gte: v.optional(v.string()),
      metadata__documents_count__lt: v.optional(v.string()),
      metadata__documents_count__lte: v.optional(v.string()),
      metadata__events_count: v.optional(v.string()),
      metadata__events_count__gt: v.optional(v.string()),
      metadata__events_count__gte: v.optional(v.string()),
      metadata__events_count__lt: v.optional(v.string()),
      metadata__events_count__lte: v.optional(v.string()),
      metadata__failed_distance: v.optional(v.string()),
      metadata__failed_distance__gt: v.optional(v.string()),
      metadata__failed_distance__gte: v.optional(v.string()),
      metadata__failed_distance__lt: v.optional(v.string()),
      metadata__failed_distance__lte: v.optional(v.string()),
      metadata__failed_duration: v.optional(v.string()),
      metadata__failed_duration__gt: v.optional(v.string()),
      metadata__failed_duration__gte: v.optional(v.string()),
      metadata__failed_duration__lt: v.optional(v.string()),
      metadata__failed_duration__lte: v.optional(v.string()),
      metadata__forms_completed_count: v.optional(v.string()),
      metadata__forms_completed_count__gt: v.optional(v.string()),
      metadata__forms_completed_count__gte: v.optional(v.string()),
      metadata__forms_completed_count__lt: v.optional(v.string()),
      metadata__forms_completed_count__lte: v.optional(v.string()),
      metadata__forms_count: v.optional(v.string()),
      metadata__forms_count__gt: v.optional(v.string()),
      metadata__forms_count__gte: v.optional(v.string()),
      metadata__forms_count__lt: v.optional(v.string()),
      metadata__forms_count__lte: v.optional(v.string()),
      metadata__last_accepted_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_accepted_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_accepted_at__gt: v.optional(v.string()),
      metadata__last_accepted_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_accepted_at__gte: v.optional(v.string()),
      metadata__last_accepted_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_accepted_at__lt: v.optional(v.string()),
      metadata__last_accepted_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_accepted_at__lte: v.optional(v.string()),
      metadata__last_accepted_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_active_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_active_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_active_at__gt: v.optional(v.string()),
      metadata__last_active_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_active_at__gte: v.optional(v.string()),
      metadata__last_active_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_active_at__lt: v.optional(v.string()),
      metadata__last_active_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_active_at__lte: v.optional(v.string()),
      metadata__last_active_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_assigned_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_assigned_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_assigned_at__gt: v.optional(v.string()),
      metadata__last_assigned_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_assigned_at__gte: v.optional(v.string()),
      metadata__last_assigned_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_assigned_at__lt: v.optional(v.string()),
      metadata__last_assigned_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_assigned_at__lte: v.optional(v.string()),
      metadata__last_assigned_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_cancelled_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_cancelled_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_cancelled_at__gt: v.optional(v.string()),
      metadata__last_cancelled_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_cancelled_at__gte: v.optional(v.string()),
      metadata__last_cancelled_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_cancelled_at__lt: v.optional(v.string()),
      metadata__last_cancelled_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_cancelled_at__lte: v.optional(v.string()),
      metadata__last_cancelled_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_completed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_completed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_completed_at__gt: v.optional(v.string()),
      metadata__last_completed_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_completed_at__gte: v.optional(v.string()),
      metadata__last_completed_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_completed_at__lt: v.optional(v.string()),
      metadata__last_completed_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_completed_at__lte: v.optional(v.string()),
      metadata__last_completed_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_failed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_failed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_failed_at__gt: v.optional(v.string()),
      metadata__last_failed_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_failed_at__gte: v.optional(v.string()),
      metadata__last_failed_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_failed_at__lt: v.optional(v.string()),
      metadata__last_failed_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_failed_at__lte: v.optional(v.string()),
      metadata__last_failed_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_transit_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_transit_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_transit_at__gt: v.optional(v.string()),
      metadata__last_transit_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_transit_at__gte: v.optional(v.string()),
      metadata__last_transit_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_transit_at__lt: v.optional(v.string()),
      metadata__last_transit_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_transit_at__lte: v.optional(v.string()),
      metadata__last_transit_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_unassigned_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_unassigned_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_unassigned_at__gt: v.optional(v.string()),
      metadata__last_unassigned_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_unassigned_at__gte: v.optional(v.string()),
      metadata__last_unassigned_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_unassigned_at__lt: v.optional(v.string()),
      metadata__last_unassigned_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_unassigned_at__lte: v.optional(v.string()),
      metadata__last_unassigned_at__lte_or_isnull: v.optional(v.string()),
      metadata__signatures_count: v.optional(v.string()),
      metadata__signatures_count__gt: v.optional(v.string()),
      metadata__signatures_count__gte: v.optional(v.string()),
      metadata__signatures_count__lt: v.optional(v.string()),
      metadata__signatures_count__lte: v.optional(v.string()),
      metadata__task_event_notes_count: v.optional(v.string()),
      metadata__task_event_notes_count__gt: v.optional(v.string()),
      metadata__task_event_notes_count__gte: v.optional(v.string()),
      metadata__task_event_notes_count__lt: v.optional(v.string()),
      metadata__task_event_notes_count__lte: v.optional(v.string()),
      metadata__transit_distance: v.optional(v.string()),
      metadata__transit_distance__gt: v.optional(v.string()),
      metadata__transit_distance__gte: v.optional(v.string()),
      metadata__transit_distance__lt: v.optional(v.string()),
      metadata__transit_distance__lte: v.optional(v.string()),
      metadata__transit_duration: v.optional(v.string()),
      metadata__transit_duration__gt: v.optional(v.string()),
      metadata__transit_duration__gte: v.optional(v.string()),
      metadata__transit_duration__lt: v.optional(v.string()),
      metadata__transit_duration__lte: v.optional(v.string()),
      metadata__unassigned_distance: v.optional(v.string()),
      metadata__unassigned_distance__gt: v.optional(v.string()),
      metadata__unassigned_distance__gte: v.optional(v.string()),
      metadata__unassigned_distance__lt: v.optional(v.string()),
      metadata__unassigned_distance__lte: v.optional(v.string()),
      metadata__unassigned_duration: v.optional(v.string()),
      metadata__unassigned_duration__gt: v.optional(v.string()),
      metadata__unassigned_duration__gte: v.optional(v.string()),
      metadata__unassigned_duration__lt: v.optional(v.string()),
      metadata__unassigned_duration__lte: v.optional(v.string()),
      'metafields__namespace:key': v.optional(v.string()),
      order: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      order__auto_assign: v.optional(v.string()),
      order__created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      order__created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      order__created_at__gt: v.optional(v.string()),
      order__created_at__gt_or_isnull: v.optional(v.string()),
      order__created_at__gte: v.optional(v.string()),
      order__created_at__gte_or_isnull: v.optional(v.string()),
      order__created_at__lt: v.optional(v.string()),
      order__created_at__lt_or_isnull: v.optional(v.string()),
      order__created_at__lte: v.optional(v.string()),
      order__created_at__lte_or_isnull: v.optional(v.string()),
      order__created_by: v.optional(v.string()),
      order__created_by__in: v.optional(v.string()),
      order__created_by__isnull: v.optional(v.string()),
      order__external_id: v.optional(v.string()),
      order__external_id__icontains: v.optional(v.string()),
      order__external_id__in: v.optional(v.string()),
      order__external_id__iregex: v.optional(v.string()),
      order__external_id__isnull: v.optional(v.string()),
      order__external_id__istartswith: v.optional(v.string()),
      order__external_id__search: v.optional(v.string()),
      order__in: v.optional(v.string()),
      order__orderer: v.optional(v.string()),
      order__orderer__company: v.optional(v.string()),
      order__orderer__company__icontains: v.optional(v.string()),
      order__orderer__company__iexact: v.optional(v.string()),
      order__orderer__company__istartswith: v.optional(v.string()),
      order__orderer__emails__contained_by: v.optional(v.string()),
      order__orderer__emails__contains: v.optional(v.string()),
      order__orderer__emails__overlap: v.optional(v.string()),
      order__orderer__name: v.optional(v.string()),
      order__orderer__name__icontains: v.optional(v.string()),
      order__orderer__name__iexact: v.optional(v.string()),
      order__orderer__name__istartswith: v.optional(v.string()),
      order__orderer__notes: v.optional(v.string()),
      order__orderer__notes__icontains: v.optional(v.string()),
      order__orderer__notes__iexact: v.optional(v.string()),
      order__orderer__notes__istartswith: v.optional(v.string()),
      order__orderer__phones__contained_by: v.optional(v.string()),
      order__orderer__phones__contains: v.optional(v.string()),
      order__orderer__phones__overlap: v.optional(v.string()),
      order__reference: v.optional(v.string()),
      order__reference__icontains: v.optional(v.string()),
      order__reference__in: v.optional(v.string()),
      order__reference__iregex: v.optional(v.string()),
      order__reference__istartswith: v.optional(v.string()),
      order__reference__search: v.optional(v.string()),
      order_id: v.optional(v.string()),
      order_id__in: v.optional(v.string()),
      order_id__isnull: v.optional(v.string()),
      orderer: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      orderer__id: v.optional(v.string()),
      orderer__id__in: v.optional(v.string()),
      orderer__id__isnull: v.optional(v.string()),
      orderer__in: v.optional(v.string()),
      orderer__name: v.optional(v.string()),
      orderer__name__icontains: v.optional(v.string()),
      orderer_id: v.optional(v.string()),
      orderer_id__in: v.optional(v.string()),
      orderer_id__isnull: v.optional(v.string()),
      ordering: v.optional(v.string()),
      owner_id: v.optional(v.string()),
      owner_id__in: v.optional(v.string()),
      owner_id__isnull: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      position__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      position__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      position__gt: v.optional(v.string()),
      position__gt_or_isnull: v.optional(v.string()),
      position__gte: v.optional(v.string()),
      position__gte_or_isnull: v.optional(v.string()),
      position__lt: v.optional(v.string()),
      position__lt_or_isnull: v.optional(v.string()),
      position__lte: v.optional(v.string()),
      position__lte_or_isnull: v.optional(v.string()),
      previous_assignees__contained_by: v.optional(v.string()),
      previous_assignees__contains: v.optional(v.string()),
      previous_assignees__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      previous_assignees__overlap: v.optional(v.string()),
      priority: v.optional(v.string()),
      priority__gt: v.optional(v.string()),
      priority__gte: v.optional(v.string()),
      priority__in: v.optional(v.string()),
      priority__lt: v.optional(v.string()),
      priority__lte: v.optional(v.string()),
      receiver: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      receiver__in: v.optional(v.string()),
      receiver_id: v.optional(v.string()),
      receiver_id__in: v.optional(v.string()),
      receiver_id__isnull: v.optional(v.string()),
      reference: v.optional(v.string()),
      reference__icontains: v.optional(v.string()),
      reference__in: v.optional(v.string()),
      reference__iregex: v.optional(v.string()),
      reference__istartswith: v.optional(v.string()),
      reference__search: v.optional(v.string()),
      route: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      route__in: v.optional(v.string()),
      route_id: v.optional(v.string()),
      route_id__in: v.optional(v.string()),
      route_id__isnull: v.optional(v.string()),
      scheduled_time__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduled_time__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduled_time__gt: v.optional(v.string()),
      scheduled_time__gt_or_isnull: v.optional(v.string()),
      scheduled_time__gte: v.optional(v.string()),
      scheduled_time__gte_or_isnull: v.optional(v.string()),
      scheduled_time__lt: v.optional(v.string()),
      scheduled_time__lt_or_isnull: v.optional(v.string()),
      scheduled_time__lte: v.optional(v.string()),
      scheduled_time__lte_or_isnull: v.optional(v.string()),
      search: v.optional(v.string()),
      size__contained_by: v.optional(v.string()),
      size__contains: v.optional(v.string()),
      size__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      size__overlap: v.optional(v.string()),
      state: v.optional(
        v.picklist([
          'unassigned',
          'assigned',
          'accepted',
          'transit',
          'active',
          'completed',
          'failed',
          'cancelled',
        ]),
      ),
      state__in: v.optional(v.string()),
      state__in_or_isnull: v.optional(v.string()),
      state__not_in: v.optional(v.string()),
      state__not_in_or_isnull: v.optional(v.string()),
      task_import: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      task_import__in: v.optional(v.string()),
      unassignee_id: v.optional(v.string()),
      unassignee_id__in: v.optional(v.string()),
      unassignee_id__isnull: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
      updated_at_delay_latest: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  postTasks: oc
    .route({ method: 'POST', path: '/tasks/', tags: ['tasks'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
        actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        address: v.optional(NestedAddressSchema),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
        auto_assign: v.optional(v.boolean()),
        barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        cancelled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        category: v.optional(TaskCategoryEnumSchema),
        complete_after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        complete_before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        contact: v.optional(NestedContactSchema),
        contact_address: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        contact_address_external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
        ),
        counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        description: v.optional(v.string()),
        documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
        duration: v.optional(v.nullable(v.object({}))),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        issues: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
          v.metadata({ readOnly: true }),
        ),
        metafields: v.optional(v.record(v.string(), v.any())),
        order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        orderer: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        position: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799))),
        ),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        scheduled_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
        size: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
        trackers: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  postTasksReorder: oc
    .route({ method: 'POST', path: '/tasks/reorder/', tags: ['tasks'] })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
        assign_tasks: v.array(v.pipe(v.string(), v.url())),
        assignee: v.nullable(v.pipe(v.string(), v.url())),
        reorder_tasks: v.array(v.pipe(v.string(), v.url())),
      }),
    ),
  postTasksReposition: oc
    .route({ method: 'POST', path: '/tasks/reposition/', tags: ['tasks'] })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
        actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        address: v.optional(NestedAddressSchema),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
        auto_assign: v.optional(v.boolean()),
        barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        cancelled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        category: v.optional(TaskCategoryEnumSchema),
        complete_after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        complete_before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        contact: v.optional(NestedContactSchema),
        contact_address: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        contact_address_external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
        ),
        counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        description: v.optional(v.string()),
        documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
        duration: v.optional(v.nullable(v.object({}))),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        issues: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
          v.metadata({ readOnly: true }),
        ),
        metafields: v.optional(v.record(v.string(), v.any())),
        order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        orderer: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        position: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799))),
        ),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        scheduled_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
        size: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
        trackers: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getTasksId: oc
    .route({ method: 'GET', path: '/tasks/{id}/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
      }),
    ),
  putTasksId: oc
    .route({ method: 'PUT', path: '/tasks/{id}/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
        actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        address: v.optional(NestedAddressSchema),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
        auto_assign: v.optional(v.boolean()),
        barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        cancelled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        category: v.optional(TaskCategoryEnumSchema),
        complete_after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        complete_before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        contact: v.optional(NestedContactSchema),
        contact_address: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        contact_address_external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
        ),
        counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        description: v.optional(v.string()),
        documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
        duration: v.optional(v.nullable(v.object({}))),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        issues: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
          v.metadata({ readOnly: true }),
        ),
        metafields: v.optional(v.record(v.string(), v.any())),
        order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        orderer: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        position: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799))),
        ),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        scheduled_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
        size: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
        trackers: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  patchTasksId: oc
    .route({ method: 'PATCH', path: '/tasks/{id}/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.optional(v.pipe(v.string(), v.url())),
        actions: v.optional(v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true }))),
        address: v.optional(NestedAddressSchema),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        assignee_proximity: v.optional(
          v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
        ),
        auto_assign: v.optional(v.boolean()),
        barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        cancelled_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        category: v.optional(TaskCategoryEnumSchema),
        complete_after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        complete_before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        completed_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        contact: v.optional(NestedContactSchema),
        contact_address: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        contact_address_external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
        ),
        counts: v.optional(v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true }))),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        description: v.optional(v.string()),
        documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
        duration: v.optional(v.nullable(v.object({}))),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        forms: v.optional(v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true }))),
        issues: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
            v.metadata({ readOnly: true }),
          ),
        ),
        metafields: v.optional(v.record(v.string(), v.any())),
        order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        orderer: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        orderer_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        position: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799))),
        ),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        scheduled_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
        size: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        state: v.optional(v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true }))),
        trackers: v.optional(
          v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  postTasksIdAccept: oc
    .route({ method: 'POST', path: '/tasks/{id}/accept/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  postTasksIdAccountChange: oc
    .route({ method: 'POST', path: '/tasks/{id}/account_change/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
      }),
    ),
  postTasksIdActivate: oc
    .route({ method: 'POST', path: '/tasks/{id}/activate/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  postTasksIdAssign: oc
    .route({ method: 'POST', path: '/tasks/{id}/assign/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        assignee: v.pipe(v.string(), v.url()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  postTasksIdCancel: oc
    .route({ method: 'POST', path: '/tasks/{id}/cancel/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  postTasksIdComplete: oc
    .route({ method: 'POST', path: '/tasks/{id}/complete/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  getTasksIdDocuments: oc
    .route({ method: 'GET', path: '/tasks/{id}/documents/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
      }),
    ),
  getTasksIdEvents: oc
    .route({ method: 'GET', path: '/tasks/{id}/events/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
      }),
    ),
  postTasksIdFail: oc
    .route({ method: 'POST', path: '/tasks/{id}/fail/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  postTasksIdReject: oc
    .route({ method: 'POST', path: '/tasks/{id}/reject/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  getTasksIdSignatures: oc
    .route({ method: 'GET', path: '/tasks/{id}/signatures/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
      }),
    ),
  postTasksIdTransit: oc
    .route({ method: 'POST', path: '/tasks/{id}/transit/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  postTasksIdUnaccept: oc
    .route({ method: 'POST', path: '/tasks/{id}/unaccept/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  postTasksIdUnassign: oc
    .route({ method: 'POST', path: '/tasks/{id}/unassign/', tags: ['tasks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    ),
  getTimeLocationFeatures: oc
    .route({ method: 'GET', path: '/time_location_features/', tags: ['time_location_features'] })
    .input(
      v.object({
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        state: v.optional(v.picklist(['unknown', 'stopped', 'moving'])),
        time__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        time__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        time__gt: v.optional(v.string()),
        time__gt_or_isnull: v.optional(v.string()),
        time__gte: v.optional(v.string()),
        time__gte_or_isnull: v.optional(v.string()),
        time__lt: v.optional(v.string()),
        time__lt_or_isnull: v.optional(v.string()),
        time__lte: v.optional(v.string()),
        time__lte_or_isnull: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    ),
  postTimeLocationFeatures: oc
    .route({
      method: 'POST',
      path: '/time_location_features/',
      tags: ['time_location_features'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        accuracy: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        altitude: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        battery_level: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        heading: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        location: LocationSchema,
        model: v.pipe(v.string(), v.metadata({ readOnly: true })),
        source: v.pipe(v.string(), v.metadata({ readOnly: true })),
        speed: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        state: v.optional(TimeLocationStateEnumSchema),
        time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getTimeLocationFeaturesId: oc
    .route({
      method: 'GET',
      path: '/time_location_features/{id}/',
      tags: ['time_location_features'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putTimeLocationFeaturesId: oc
    .route({
      method: 'PUT',
      path: '/time_location_features/{id}/',
      tags: ['time_location_features'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        accuracy: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        altitude: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        battery_level: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        heading: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        location: LocationSchema,
        model: v.pipe(v.string(), v.metadata({ readOnly: true })),
        source: v.pipe(v.string(), v.metadata({ readOnly: true })),
        speed: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        state: v.optional(TimeLocationStateEnumSchema),
        time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  deleteTimeLocationFeaturesId: oc
    .route({
      method: 'DELETE',
      path: '/time_location_features/{id}/',
      tags: ['time_location_features'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchTimeLocationFeaturesId: oc
    .route({
      method: 'PATCH',
      path: '/time_location_features/{id}/',
      tags: ['time_location_features'],
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        accuracy: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        altitude: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        battery_level: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        heading: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        location: v.optional(LocationSchema),
        model: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        source: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        speed: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        state: v.optional(TimeLocationStateEnumSchema),
        time: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        user: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  getTimeLocations: oc
    .route({ method: 'GET', path: '/time_locations/', tags: ['time_locations'] })
    .input(
      v.object({
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        state: v.optional(v.picklist(['unknown', 'stopped', 'moving'])),
        time__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        time__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        time__gt: v.optional(v.string()),
        time__gt_or_isnull: v.optional(v.string()),
        time__gte: v.optional(v.string()),
        time__gte_or_isnull: v.optional(v.string()),
        time__lt: v.optional(v.string()),
        time__lt_or_isnull: v.optional(v.string()),
        time__lte: v.optional(v.string()),
        time__lte_or_isnull: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    ),
  postTimeLocations: oc
    .route({
      method: 'POST',
      path: '/time_locations/',
      tags: ['time_locations'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        accuracy: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        altitude: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        battery_level: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,3})?$/))),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        heading: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        location: LocationSchema,
        source: v.pipe(v.string(), v.metadata({ readOnly: true })),
        speed: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        state: v.optional(TimeLocationStateEnumSchema),
        time: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getTimeLocationsId: oc
    .route({ method: 'GET', path: '/time_locations/{id}/', tags: ['time_locations'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getTrackers: oc.route({ method: 'GET', path: '/trackers/', tags: ['trackers'] }).input(
    v.object({
      account: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  ),
  postTrackers: oc
    .route({ method: 'POST', path: '/trackers/', tags: ['trackers'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        active_from: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        active_states: v.optional(v.array(TaskStateEnumSchema)),
        active_until: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        autozoom: v.optional(v.boolean()),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        max_zoom_level: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        queued_states: v.optional(v.array(TaskStateEnumSchema)),
        reviewed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        reviews_allowed: v.optional(v.boolean()),
        show_call_action: v.optional(v.boolean()),
        show_destination: v.optional(v.boolean()),
        show_driver_info: v.optional(v.boolean()),
        show_eta: v.optional(v.boolean()),
        show_logo: v.optional(v.boolean()),
        show_path: v.optional(v.boolean()),
        show_predicted_delivery: v.optional(v.boolean()),
        show_sms_action: v.optional(v.boolean()),
        tasks: v.array(v.pipe(v.string(), v.url())),
        tracking_page_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getTrackersId: oc
    .route({ method: 'GET', path: '/trackers/{id}/', tags: ['trackers'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putTrackersId: oc
    .route({ method: 'PUT', path: '/trackers/{id}/', tags: ['trackers'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        active_from: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        active_states: v.optional(v.array(TaskStateEnumSchema)),
        active_until: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        autozoom: v.optional(v.boolean()),
        created_by: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        max_zoom_level: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        queued_states: v.optional(v.array(TaskStateEnumSchema)),
        reviewed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        reviews_allowed: v.optional(v.boolean()),
        show_call_action: v.optional(v.boolean()),
        show_destination: v.optional(v.boolean()),
        show_driver_info: v.optional(v.boolean()),
        show_eta: v.optional(v.boolean()),
        show_logo: v.optional(v.boolean()),
        show_path: v.optional(v.boolean()),
        show_predicted_delivery: v.optional(v.boolean()),
        show_sms_action: v.optional(v.boolean()),
        tasks: v.array(v.pipe(v.string(), v.url())),
        tracking_page_url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  patchTrackersId: oc
    .route({ method: 'PATCH', path: '/trackers/{id}/', tags: ['trackers'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        active_from: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        active_states: v.optional(v.array(TaskStateEnumSchema)),
        active_until: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        autozoom: v.optional(v.boolean()),
        created_by: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        max_zoom_level: v.optional(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
        ),
        queued_states: v.optional(v.array(TaskStateEnumSchema)),
        reviewed_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        reviews_allowed: v.optional(v.boolean()),
        show_call_action: v.optional(v.boolean()),
        show_destination: v.optional(v.boolean()),
        show_driver_info: v.optional(v.boolean()),
        show_eta: v.optional(v.boolean()),
        show_logo: v.optional(v.boolean()),
        show_path: v.optional(v.boolean()),
        show_predicted_delivery: v.optional(v.boolean()),
        show_sms_action: v.optional(v.boolean()),
        tasks: v.optional(v.array(v.pipe(v.string(), v.url()))),
        tracking_page_url: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  getTrackersIdPublic: oc
    .route({ method: 'GET', path: '/trackers/{id}/public/', tags: ['trackers'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getUsers: oc.route({ method: 'GET', path: '/users/', tags: ['users'] }).input(
    v.object({
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xml'])),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
    }),
  ),
  postUsers: oc
    .route({ method: 'POST', path: '/users/', tags: ['users'] })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        address: v.optional(NestedAddressSchema),
        display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        email: v.pipe(v.string(), v.email()),
        first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  getUsersId: oc
    .route({ method: 'GET', path: '/users/{id}/', tags: ['users'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  putUsersId: oc
    .route({ method: 'PUT', path: '/users/{id}/', tags: ['users'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        address: v.optional(NestedAddressSchema),
        display_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        email: v.pipe(v.string(), v.email()),
        first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    ),
  deleteUsersId: oc
    .route({ method: 'DELETE', path: '/users/{id}/', tags: ['users'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  patchUsersId: oc
    .route({ method: 'PATCH', path: '/users/{id}/', tags: ['users'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        address: v.optional(NestedAddressSchema),
        display_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        email: v.optional(v.pipe(v.string(), v.email())),
        first_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        last_name: v.optional(v.pipe(v.string(), v.maxCodePoints(30))),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    ),
  postUsersIdActivate: oc
    .route({ method: 'POST', path: '/users/{id}/activate/', tags: ['users'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        password: v.optional(v.pipe(v.string(), v.metadata({ writeOnly: true }))),
        token: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ writeOnly: true }),
        ),
      }),
    ),
  getUsersIdOnDuty: oc
    .route({ method: 'GET', path: '/users/{id}/on_duty/', tags: ['users'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  putUsersIdOnDuty: oc
    .route({ method: 'PUT', path: '/users/{id}/on_duty/', tags: ['users'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
        account: v.pipe(v.string(), v.url()),
      }),
    ),
  deleteUsersIdOnDuty: oc
    .route({ method: 'DELETE', path: '/users/{id}/on_duty/', tags: ['users'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xml'])),
      }),
    ),
  getUsersOnDutyLog: oc
    .route({ method: 'GET', path: '/users_on_duty_log/', tags: ['users_on_duty_log'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        account_role: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        mode: v.optional(v.picklist(['online', 'offline'])),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.picklist(['on_duty', 'off_duty'])),
        timestamp__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        timestamp__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        timestamp__gt: v.optional(v.string()),
        timestamp__gt_or_isnull: v.optional(v.string()),
        timestamp__gte: v.optional(v.string()),
        timestamp__gte_or_isnull: v.optional(v.string()),
        timestamp__lt: v.optional(v.string()),
        timestamp__lt_or_isnull: v.optional(v.string()),
        timestamp__lte: v.optional(v.string()),
        timestamp__lte_or_isnull: v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    ),
  postUsersOnDutyLog: oc
    .route({
      method: 'POST',
      path: '/users_on_duty_log/',
      tags: ['users_on_duty_log'],
      successStatus: 201,
    })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        account_role: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        mode: v.optional(ModeEnumSchema),
        status: StatusEnumSchema,
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        user: v.optional(v.pipe(v.string(), v.url())),
      }),
    ),
  getUsersOnDutyLogId: oc
    .route({ method: 'GET', path: '/users_on_duty_log/{id}/', tags: ['users_on_duty_log'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getWebhooks: oc.route({ method: 'GET', path: '/webhooks/', tags: ['webhooks'] }).input(
    v.object({
      account: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      document_events: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      review_events: v.optional(v.string()),
      search: v.optional(v.string()),
      signature_events: v.optional(v.string()),
      state: v.optional(v.picklist(['inactive', 'active', 'disabled'])),
      task_events: v.optional(v.string()),
      version: v.optional(v.string()),
    }),
  ),
  postWebhooks: oc
    .route({ method: 'POST', path: '/webhooks/', tags: ['webhooks'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        disable_message: v.pipe(v.string(), v.metadata({ readOnly: true })),
        disabled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        document_events: v.optional(v.boolean()),
        failure_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        headers: v.optional(v.record(v.string(), v.any())),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        notification_emails: v.optional(
          v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        ),
        review_events: v.optional(v.boolean()),
        shared_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        signature_events: v.optional(v.boolean()),
        state: v.pipe(WebhookStateEnumSchema, v.metadata({ readOnly: true })),
        target: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        task_events: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        version: v.optional(VersionEnumSchema),
      }),
    ),
  getWebhooksId: oc
    .route({ method: 'GET', path: '/webhooks/{id}/', tags: ['webhooks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  putWebhooksId: oc
    .route({ method: 'PUT', path: '/webhooks/{id}/', tags: ['webhooks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        disable_message: v.pipe(v.string(), v.metadata({ readOnly: true })),
        disabled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        document_events: v.optional(v.boolean()),
        failure_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        headers: v.optional(v.record(v.string(), v.any())),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        notification_emails: v.optional(
          v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        ),
        review_events: v.optional(v.boolean()),
        shared_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        signature_events: v.optional(v.boolean()),
        state: v.pipe(WebhookStateEnumSchema, v.metadata({ readOnly: true })),
        target: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        task_events: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        version: v.optional(VersionEnumSchema),
      }),
    ),
  deleteWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/{id}/',
      tags: ['webhooks'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  patchWebhooksId: oc
    .route({ method: 'PATCH', path: '/webhooks/{id}/', tags: ['webhooks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        activated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        disable_message: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        disabled_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        document_events: v.optional(v.boolean()),
        failure_count: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        ),
        headers: v.optional(v.record(v.string(), v.any())),
        name: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        notification_emails: v.optional(
          v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        ),
        review_events: v.optional(v.boolean()),
        shared_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        signature_events: v.optional(v.boolean()),
        state: v.optional(v.pipe(WebhookStateEnumSchema, v.metadata({ readOnly: true }))),
        target: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
        task_events: v.optional(v.boolean()),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        version: v.optional(VersionEnumSchema),
      }),
    ),
  postWebhooksIdActive: oc
    .route({ method: 'POST', path: '/webhooks/{id}/active/', tags: ['webhooks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        disable_message: v.pipe(v.string(), v.metadata({ readOnly: true })),
        disabled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        document_events: v.optional(v.boolean()),
        failure_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        headers: v.optional(v.record(v.string(), v.any())),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        notification_emails: v.optional(
          v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        ),
        review_events: v.optional(v.boolean()),
        shared_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        signature_events: v.optional(v.boolean()),
        state: v.pipe(WebhookStateEnumSchema, v.metadata({ readOnly: true })),
        target: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        task_events: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        version: v.optional(VersionEnumSchema),
      }),
    ),
  postWebhooksIdInactive: oc
    .route({ method: 'POST', path: '/webhooks/{id}/inactive/', tags: ['webhooks'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        disable_message: v.pipe(v.string(), v.metadata({ readOnly: true })),
        disabled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        document_events: v.optional(v.boolean()),
        failure_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        headers: v.optional(v.record(v.string(), v.any())),
        name: v.pipe(v.string(), v.maxCodePoints(100)),
        notification_emails: v.optional(
          v.array(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
        ),
        review_events: v.optional(v.boolean()),
        shared_secret: v.optional(v.pipe(v.string(), v.maxCodePoints(40))),
        signature_events: v.optional(v.boolean()),
        state: v.pipe(WebhookStateEnumSchema, v.metadata({ readOnly: true })),
        target: v.pipe(v.string(), v.url(), v.maxCodePoints(200)),
        task_events: v.optional(v.boolean()),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        version: v.optional(VersionEnumSchema),
      }),
    ),
  getWorkerFeatures: oc
    .route({ method: 'GET', path: '/worker_features/', tags: ['worker_features'] })
    .input(
      v.object({
        account: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        account__in: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        state: v.optional(v.picklist(['unknown', 'stopped', 'moving'])),
        time__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        time__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        time__gt: v.optional(v.string()),
        time__gt_or_isnull: v.optional(v.string()),
        time__gte: v.optional(v.string()),
        time__gte_or_isnull: v.optional(v.string()),
        time__lt: v.optional(v.string()),
        time__lt_or_isnull: v.optional(v.string()),
        time__lte: v.optional(v.string()),
        time__lte_or_isnull: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
        user: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        user__in: v.optional(v.string()),
      }),
    ),
  getWorkerFeaturesUserId: oc
    .route({ method: 'GET', path: '/worker_features/{user_id}/', tags: ['worker_features'] })
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
  getWorkerTracks: oc
    .route({ method: 'GET', path: '/worker_tracks/', tags: ['worker_tracks'] })
    .input(
      v.object({
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        end_time__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_time__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_time__gt: v.optional(v.string()),
        end_time__gt_or_isnull: v.optional(v.string()),
        end_time__gte: v.optional(v.string()),
        end_time__gte_or_isnull: v.optional(v.string()),
        end_time__lt: v.optional(v.string()),
        end_time__lt_or_isnull: v.optional(v.string()),
        end_time__lte: v.optional(v.string()),
        end_time__lte_or_isnull: v.optional(v.string()),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        start_time__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start_time__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start_time__gt: v.optional(v.string()),
        start_time__gt_or_isnull: v.optional(v.string()),
        start_time__gte: v.optional(v.string()),
        start_time__gte_or_isnull: v.optional(v.string()),
        start_time__lt: v.optional(v.string()),
        start_time__lt_or_isnull: v.optional(v.string()),
        start_time__lte: v.optional(v.string()),
        start_time__lte_or_isnull: v.optional(v.string()),
        updated_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updated_at__gt: v.optional(v.string()),
        updated_at__gt_or_isnull: v.optional(v.string()),
        updated_at__gte: v.optional(v.string()),
        updated_at__gte_or_isnull: v.optional(v.string()),
        updated_at__lt: v.optional(v.string()),
        updated_at__lt_or_isnull: v.optional(v.string()),
        updated_at__lte: v.optional(v.string()),
        updated_at__lte_or_isnull: v.optional(v.string()),
      }),
    ),
  getWorkingState: oc
    .route({ method: 'GET', path: '/working_state/', tags: ['working_state'] })
    .input(
      v.object({
        account: v.optional(v.string()),
        account_role: v.optional(v.string()),
        created_at__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        created_at__gt: v.optional(v.string()),
        created_at__gt_or_isnull: v.optional(v.string()),
        created_at__gte: v.optional(v.string()),
        created_at__gte_or_isnull: v.optional(v.string()),
        created_at__lt: v.optional(v.string()),
        created_at__lt_or_isnull: v.optional(v.string()),
        created_at__lte: v.optional(v.string()),
        created_at__lte_or_isnull: v.optional(v.string()),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
        mode: v.optional(v.picklist(['online', 'offline'])),
        ordering: v.optional(v.string()),
        page_size: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        status: v.optional(v.picklist(['on_duty', 'off_duty'])),
        timestamp__date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        timestamp__date_or_isnull: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        timestamp__gt: v.optional(v.string()),
        timestamp__gt_or_isnull: v.optional(v.string()),
        timestamp__gte: v.optional(v.string()),
        timestamp__gte_or_isnull: v.optional(v.string()),
        timestamp__lt: v.optional(v.string()),
        timestamp__lt_or_isnull: v.optional(v.string()),
        timestamp__lte: v.optional(v.string()),
        timestamp__lte_or_isnull: v.optional(v.string()),
        user: v.optional(v.string()),
      }),
    ),
  postWorkingState: oc
    .route({ method: 'POST', path: '/working_state/', tags: ['working_state'], successStatus: 201 })
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.optional(v.pipe(v.string(), v.url())),
        account_role: v.optional(v.pipe(v.string(), v.url())),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        mode: v.optional(ModeEnumSchema),
        status: StatusEnumSchema,
        timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        user: v.optional(v.pipe(v.string(), v.url())),
      }),
    ),
  getWorkingStateId: oc
    .route({ method: 'GET', path: '/working_state/{id}/', tags: ['working_state'] })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        format: v.optional(v.picklist(['json', 'xlsx'])),
      }),
    ),
}
