import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'account?': type('string'),
        'activated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'activated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'activated_at__gt?': type('string'),
        'activated_at__gt_or_isnull?': type('string'),
        'activated_at__gte?': type('string'),
        'activated_at__gte_or_isnull?': type('string'),
        'activated_at__lt?': type('string'),
        'activated_at__lt_or_isnull?': type('string'),
        'activated_at__lte?': type('string'),
        'activated_at__lte_or_isnull?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'deleted_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'deleted_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'deleted_at__gt?': type('string'),
        'deleted_at__gt_or_isnull?': type('string'),
        'deleted_at__gte?': type('string'),
        'deleted_at__gte_or_isnull?': type('string'),
        'deleted_at__lt?': type('string'),
        'deleted_at__lt_or_isnull?': type('string'),
        'deleted_at__lte?': type('string'),
        'deleted_at__lte_or_isnull?': type('string'),
        'display_name?': type('string'),
        'format?': type("'json' | 'xml'"),
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_integration?': type('string'),
        'is_manager?': type('string'),
        'is_worker?': type('string'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'state?': type("'inactive' | 'active' | 'deleted'"),
        'state__in?': type('string'),
        'state__in_or_isnull?': type('string'),
        'state__not_in?': type('string'),
        'state__not_in_or_isnull?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'user?': type('string'),
      }),
    ),
  postAccountRoles: oc
    .route({ method: 'POST', path: '/account_roles/', tags: ['account_roles'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xml'"),
        account: type('string.url'),
        activated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        deleted_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'display_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        email: type('string.email'),
        id: type('string.uuid'),
        is_active: type('boolean'),
        'is_integration?': type('boolean'),
        'is_manager?': type('boolean'),
        is_on_duty: type('boolean'),
        'is_worker?': type('boolean'),
        last_time_location: type('string.url'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'route_end_address?': type(NestedAddressSchema).or('null'),
        'route_start_address?': type(NestedAddressSchema).or('null'),
        'show_unassigned?': type('boolean'),
        signature_image: type('string.url'),
        state: AccountRoleStateEnumSchema,
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'user?': type('string.url'),
        'vehicle_capacity?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'vehicle_profile?': VehicleProfileEnumSchema,
        'vehicle_registration_number?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'vehicle_service_time_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
        'vehicle_speed_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
      }),
    ),
  getAccountRolesId: oc
    .route({ method: 'GET', path: '/account_roles/{id}/', tags: ['account_roles'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  putAccountRolesId: oc
    .route({ method: 'PUT', path: '/account_roles/{id}/', tags: ['account_roles'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        account: type('string.url'),
        activated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        deleted_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'display_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        email: type('string.email'),
        is_active: type('boolean'),
        'is_integration?': type('boolean'),
        'is_manager?': type('boolean'),
        is_on_duty: type('boolean'),
        'is_worker?': type('boolean'),
        last_time_location: type('string.url'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'route_end_address?': type(NestedAddressSchema).or('null'),
        'route_start_address?': type(NestedAddressSchema).or('null'),
        'show_unassigned?': type('boolean'),
        signature_image: type('string.url'),
        state: AccountRoleStateEnumSchema,
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'user?': type('string.url'),
        'vehicle_capacity?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'vehicle_profile?': VehicleProfileEnumSchema,
        'vehicle_registration_number?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'vehicle_service_time_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
        'vehicle_speed_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  patchAccountRolesId: oc
    .route({ method: 'PATCH', path: '/account_roles/{id}/', tags: ['account_roles'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'account?': type('string.url'),
        'activated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'deleted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'display_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'email?': type('string.email'),
        'is_active?': type('boolean'),
        'is_integration?': type('boolean'),
        'is_manager?': type('boolean'),
        'is_on_duty?': type('boolean'),
        'is_worker?': type('boolean'),
        'last_time_location?': type('string.url'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'route_end_address?': type(NestedAddressSchema).or('null'),
        'route_start_address?': type(NestedAddressSchema).or('null'),
        'show_unassigned?': type('boolean'),
        'signature_image?': type('string.url'),
        'state?': AccountRoleStateEnumSchema,
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
        'user?': type('string.url'),
        'vehicle_capacity?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'vehicle_profile?': VehicleProfileEnumSchema,
        'vehicle_registration_number?': type('string').narrow(
          (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
        ),
        'vehicle_service_time_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
        'vehicle_speed_factor?': type('string').and(/^-?\d{0,1}(?:\.\d{0,1})?$/),
      }),
    ),
  postAccountRolesIdActivate: oc
    .route({ method: 'POST', path: '/account_roles/{id}/activate/', tags: ['account_roles'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        token: type('string.uuid'),
      }),
    ),
  postAccountRolesIdNotify: oc
    .route({ method: 'POST', path: '/account_roles/{id}/notify/', tags: ['account_roles'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  getAccountRolesIdToken: oc
    .route({ method: 'GET', path: '/account_roles/{id}/token/', tags: ['account_roles'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  getAccounts: oc.route({ method: 'GET', path: '/accounts/', tags: ['accounts'] }).input(
    type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  getAccountsId: oc
    .route({ method: 'GET', path: '/accounts/{id}/', tags: ['accounts'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putAccountsId: oc
    .route({ method: 'PUT', path: '/accounts/{id}/', tags: ['accounts'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'address?': type(NestedAddressSchema).or('null'),
        'assignee_proximity_radius?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'auto_assign_max_distance?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('How far can a task be auto assigned to a worker in meters?'),
        'auto_assign_max_tasks?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('How many tasks can be auto assigned to a worker?'),
        'auto_assign_optimize?': type('boolean').describe(
          'Check the optimizer results before assignment?',
        ),
        'auto_assign_orders?': type('boolean'),
        'auto_assign_rotate?': type(type({}))
          .or('null')
          .describe(
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          ),
        'auto_assign_time_before?': type('string | null'),
        'billing_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'billing_company?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_country?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        billing_method: AccountBillingMethodEnumSchema,
        'billing_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'billing_vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        calendar_task_template: type('string'),
        'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
        custom_integration_url: type('string.url'),
        dashboard_task_template: type('string'),
        dashboard_worker_limit: type('number.integer'),
        'date_format?': DateFormatEnumSchema,
        'distance_units?': DistanceUnitsEnumSchema,
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
        'feature_app_task_search?': type('boolean'),
        feature_change_task_account: type('boolean'),
        'feature_document_signing?': type('boolean').describe('Allow choosing documents to sign.'),
        feature_geocoding_country_code: CountryCodeEnumSchema.describe(
          'Limit geocoding to the selected country.',
        ),
        'feature_navigation_app_selection?': type('boolean'),
        'feature_navigation_use_address?': type('boolean'),
        'feature_show_tutorial?': type('boolean'),
        'feature_show_unassigned_to_workers?': type('boolean'),
        'feature_task_accept?': type('boolean'),
        'feature_task_created_sound?': type('boolean'),
        'feature_task_reject?': type('boolean'),
        'feature_tracker_reviews_allowed?': type('boolean'),
        'language?': LanguageEnumSchema,
        managers: type('string.url'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'optimization_objective?': ObjectiveEnumSchema.describe(
          'Specify the default objective for your optimizationions',
        ),
        'optimize_after_create?': type('boolean'),
        owner: type('string.url'),
        'reference_autogenerate?': type('boolean'),
        'reference_length?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference_offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference_prefix?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'registry_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'review_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'route_end_address?': type(NestedAddressSchema).or('null'),
        'route_start_address?': type(NestedAddressSchema).or('null'),
        slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
        state: AccountStateEnumSchema,
        stripe_customer_id: type('string'),
        stripe_payment_method_id: type('string').describe(
          'Reflects current default payment method. For reference only. ',
        ),
        'task_duration?': type({}),
        'task_expiry_duration_from_complete_after?': type(type({})).or('null').describe('HH:mm:ss'),
        'task_expiry_duration_from_complete_before?': type(type({}))
          .or('null')
          .describe('HH:mm:ss'),
        'task_expiry_state?': TaskExpiryStateEnumSchema,
        'time_format?': TimeFormatEnumSchema,
        'timezone?': TimezoneEnumSchema,
        'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
        url: type('string.url'),
        'vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        workers: type('string.url'),
      }),
    ),
  patchAccountsId: oc
    .route({ method: 'PATCH', path: '/accounts/{id}/', tags: ['accounts'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'address?': type(NestedAddressSchema).or('null'),
        'assignee_proximity_radius?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'auto_assign_max_distance?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('How far can a task be auto assigned to a worker in meters?'),
        'auto_assign_max_tasks?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('How many tasks can be auto assigned to a worker?'),
        'auto_assign_optimize?': type('boolean').describe(
          'Check the optimizer results before assignment?',
        ),
        'auto_assign_orders?': type('boolean'),
        'auto_assign_rotate?': type(type({}))
          .or('null')
          .describe(
            'Time after non-accepted task assignees will be rotated. Leave empty in case the orders should not be rotated',
          ),
        'auto_assign_time_before?': type('string | null'),
        'billing_address?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'billing_company?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_country?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'billing_method?': AccountBillingMethodEnumSchema,
        'billing_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'billing_phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'billing_vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'calendar_task_template?': type('string'),
        'country_code?': type(CountryCodeEnumSchema).or(BlankEnumSchema),
        'custom_integration_url?': type('string.url'),
        'dashboard_task_template?': type('string'),
        'dashboard_worker_limit?': type('number.integer'),
        'date_format?': DateFormatEnumSchema,
        'distance_units?': DistanceUnitsEnumSchema,
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'feature_address_autosuggest_provider?': FeatureAddressAutosuggestProviderEnumSchema,
        'feature_app_task_search?': type('boolean'),
        'feature_change_task_account?': type('boolean'),
        'feature_document_signing?': type('boolean').describe('Allow choosing documents to sign.'),
        'feature_geocoding_country_code?': CountryCodeEnumSchema.describe(
          'Limit geocoding to the selected country.',
        ),
        'feature_navigation_app_selection?': type('boolean'),
        'feature_navigation_use_address?': type('boolean'),
        'feature_show_tutorial?': type('boolean'),
        'feature_show_unassigned_to_workers?': type('boolean'),
        'feature_task_accept?': type('boolean'),
        'feature_task_created_sound?': type('boolean'),
        'feature_task_reject?': type('boolean'),
        'feature_tracker_reviews_allowed?': type('boolean'),
        'language?': LanguageEnumSchema,
        'managers?': type('string.url'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'optimization_objective?': ObjectiveEnumSchema.describe(
          'Specify the default objective for your optimizationions',
        ),
        'optimize_after_create?': type('boolean'),
        'owner?': type('string.url'),
        'reference_autogenerate?': type('boolean'),
        'reference_length?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference_offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference_prefix?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'registry_code?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'review_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'route_end_address?': type(NestedAddressSchema).or('null'),
        'route_start_address?': type(NestedAddressSchema).or('null'),
        'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
        'state?': AccountStateEnumSchema,
        'stripe_customer_id?': type('string'),
        'stripe_payment_method_id?': type('string').describe(
          'Reflects current default payment method. For reference only. ',
        ),
        'task_duration?': type({}),
        'task_expiry_duration_from_complete_after?': type(type({})).or('null').describe('HH:mm:ss'),
        'task_expiry_duration_from_complete_before?': type(type({}))
          .or('null')
          .describe('HH:mm:ss'),
        'task_expiry_state?': TaskExpiryStateEnumSchema,
        'time_format?': TimeFormatEnumSchema,
        'timezone?': TimezoneEnumSchema,
        'type?': type(Type21dEnumSchema).or(BlankEnumSchema),
        'url?': type('string.url'),
        'vatin?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'workers?': type('string.url'),
      }),
    ),
  getAccountsIdBraintreeCustomer: oc
    .route({ method: 'GET', path: '/accounts/{id}/braintree_customer/', tags: ['accounts'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  postAccountsIdChangeOwner: oc
    .route({ method: 'POST', path: '/accounts/{id}/change_owner/', tags: ['accounts'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        owner: type('string.url'),
      }),
    ),
  getAccountsIdManagers: oc
    .route({ method: 'GET', path: '/accounts/{id}/managers/', tags: ['accounts'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  postAccountsIdManagers: oc
    .route({ method: 'POST', path: '/accounts/{id}/managers/', tags: ['accounts'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        display_name: type('string'),
        email: type('string.email'),
        first_name: type('string'),
        is_on_duty: type('boolean'),
        last_name: type('string'),
        phone: type('string'),
        url: type('string.url'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putAccountsIdStripeAttachPaymentMethod: oc
    .route({
      method: 'PUT',
      path: '/accounts/{id}/stripe_attach_payment_method/',
      tags: ['accounts'],
      description:
        "Action to (re)set the account stripe customer and payment method to new values.\nBy default the attached method will also be set as default.\nIf this is not desired, you can send\n\n    'set_default': False",
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'set_default?': type('boolean'),
        'stripe_customer_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        stripe_payment_method_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Reflects current default payment method. For reference only. '),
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
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        payment_method_id: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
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
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        payment_method_id: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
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
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        stripe_payment_method_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Reflects current default payment method. For reference only. '),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getAccountsIdStripeGetSetupAttempt: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/stripe_get_setup_attempt/',
      tags: ['accounts'],
      description: 'Fetch a single setup intent',
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getAccountsIdStripeGetSetupIntent: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/stripe_get_setup_intent/',
      tags: ['accounts'],
      description: 'Fetch a single setup intent',
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getAccountsIdStripePaymentMethods: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/stripe_payment_methods/',
      tags: ['accounts'],
      description:
        'Fetch all customer payment methods.\nThis includes all attached payment methods, default method_id',
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putAccountsIdStripeSetDefaultPaymentMethod: oc
    .route({
      method: 'PUT',
      path: '/accounts/{id}/stripe_set_default_payment_method/',
      tags: ['accounts'],
      description: 'Action to set a payment method to default.',
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        stripe_payment_method_id: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Reflects current default payment method. For reference only. '),
      }),
    ),
  getAccountsIdStripeSetupIntents: oc
    .route({
      method: 'GET',
      path: '/accounts/{id}/stripe_setup_intents/',
      tags: ['accounts'],
      description: 'Fetch existing setup intents',
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getAccountsIdWorkers: oc
    .route({ method: 'GET', path: '/accounts/{id}/workers/', tags: ['accounts'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  postAccountsIdWorkers: oc
    .route({ method: 'POST', path: '/accounts/{id}/workers/', tags: ['accounts'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        display_name: type('string'),
        email: type('string.email'),
        first_name: type('string'),
        is_on_duty: type('boolean'),
        last_name: type('string'),
        phone: type('string'),
        url: type('string.url'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getAddons: oc.route({ method: 'GET', path: '/addons/', tags: ['addons'] }).input(
    type({
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  getAddonsId: oc
    .route({ method: 'GET', path: '/addons/{id}/', tags: ['addons'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  postAuthenticate: oc
    .route({ method: 'POST', path: '/authenticate/', tags: ['authenticate'] })
    .input(AuthTokenSchema)
    .output(AuthTokenSchema),
  getBillingCustomers: oc
    .route({ method: 'GET', path: '/billing/customers/', tags: ['billing'] })
    .input(
      type({
        'account?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  postBillingCustomers: oc
    .route({ method: 'POST', path: '/billing/customers/', tags: ['billing'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'braintree_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
          ),
        ).or('null'),
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        id: type('string.uuid'),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'payment_method_nonce?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        ).or('null'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'vat?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
  getBillingCustomersId: oc
    .route({ method: 'GET', path: '/billing/customers/{id}/', tags: ['billing'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putBillingCustomersId: oc
    .route({ method: 'PUT', path: '/billing/customers/{id}/', tags: ['billing'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'braintree_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
          ),
        ).or('null'),
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'payment_method_nonce?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        ).or('null'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'vat?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
  patchBillingCustomersId: oc
    .route({ method: 'PATCH', path: '/billing/customers/{id}/', tags: ['billing'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'braintree_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
          ),
        ).or('null'),
        'company?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'payment_method_nonce?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        ).or('null'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
        'vat?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'website?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      }),
    ),
  getBillingCustomersIdClientToken: oc
    .route({ method: 'GET', path: '/billing/customers/{id}/client_token/', tags: ['billing'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getBillingInvoices: oc
    .route({ method: 'GET', path: '/billing/invoices/', tags: ['billing'] })
    .input(
      type({
        'account?': type('string'),
        'billing_method?': type("'braintree' | 'invoice' | 'stripe'"),
        'confirmed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'confirmed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'confirmed_at__gt?': type('string'),
        'confirmed_at__gt_or_isnull?': type('string'),
        'confirmed_at__gte?': type('string'),
        'confirmed_at__gte_or_isnull?': type('string'),
        'confirmed_at__lt?': type('string'),
        'confirmed_at__lt_or_isnull?': type('string'),
        'confirmed_at__lte?': type('string'),
        'confirmed_at__lte_or_isnull?': type('string'),
        'created_at?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': type("'draft' | 'confirmed' | 'overdue' | 'paid' | 'cancelled'"),
      }),
    ),
  getBillingInvoicesId: oc
    .route({ method: 'GET', path: '/billing/invoices/{id}/', tags: ['billing'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putBillingInvoicesId: oc
    .route({ method: 'PUT', path: '/billing/invoices/{id}/', tags: ['billing'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: InvoiceAccountSchema,
        billing_method: InvoiceBillingMethodEnumSchema,
        confirmed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        confirmed_by: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        currency: type('string'),
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        items: type(InvoiceItemSchema).array(),
        paid_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        period: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .array()
          .describe('Indicates what period the price was calculated for'),
        pricing: type('string.uuid'),
        state: InvoiceStateEnumSchema,
        total_no_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        total_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        total_with_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        vat: type('boolean'),
      }),
    ),
  patchBillingInvoicesId: oc
    .route({ method: 'PATCH', path: '/billing/invoices/{id}/', tags: ['billing'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': InvoiceAccountSchema,
        'billing_method?': InvoiceBillingMethodEnumSchema,
        'confirmed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'confirmed_by?': type('string.url'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'currency?': type('string'),
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'items?': type(InvoiceItemSchema).array(),
        'paid_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'period?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .array()
          .describe('Indicates what period the price was calculated for'),
        'pricing?': type('string.uuid'),
        'state?': InvoiceStateEnumSchema,
        'total_no_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        'total_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        'total_with_vat?': type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
        'vat?': type('boolean'),
      }),
    ),
  postBillingInvoicesIdMarkAsPaid: oc
    .route({ method: 'POST', path: '/billing/invoices/{id}/mark_as_paid/', tags: ['billing'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: InvoiceAccountSchema,
        billing_method: InvoiceBillingMethodEnumSchema,
        confirmed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        confirmed_by: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        currency: type('string'),
        'due_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        items: type(InvoiceItemSchema).array(),
        paid_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        period: type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .array()
          .describe('Indicates what period the price was calculated for'),
        pricing: type('string.uuid'),
        state: InvoiceStateEnumSchema,
        total_no_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        total_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        total_with_vat: type('string').and(/^-?\d{0,7}(?:\.\d{0,2})?$/),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        vat: type('boolean'),
      }),
    ),
  getBillingStripePayments: oc
    .route({ method: 'GET', path: '/billing/stripe_payments/', tags: ['billing'] })
    .input(
      type({
        'billable_account?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'invoice?': type('string'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': type(
          "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'retried' | 'cancelled'",
        ),
        'stripe_state?': type(
          "null | 'requires_payment_method' | 'requires_confirmation' | 'requires_capture' | 'requires_action' | 'processing' | 'succeeded' | 'canceled'",
        ),
      }),
    ),
  getBillingStripePaymentsId: oc
    .route({ method: 'GET', path: '/billing/stripe_payments/{id}/', tags: ['billing'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getBillingTransactions: oc
    .route({ method: 'GET', path: '/billing/transactions/', tags: ['billing'] })
    .input(
      type({
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'customer?': type('string'),
        'format?': type("'json' | 'xlsx'"),
        'invoice__account?': type('string'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': type(
          "'draft' | 'failed' | 'saved' | 'settled' | 'rejected' | 'voided' | 'refunded' | 'retried' | 'cancelled' | 'imported'",
        ),
      }),
    ),
  getBillingTransactionsId: oc
    .route({ method: 'GET', path: '/billing/transactions/{id}/', tags: ['billing'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getClientRoles: oc.route({ method: 'GET', path: '/client_roles/', tags: ['client_roles'] }).input(
    type({
      'account?': type('string'),
      'client?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'is_active?': type('string'),
      'is_manager?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
      'user?': type('string'),
    }),
  ),
  postClientRoles: oc
    .route({ method: 'POST', path: '/client_roles/', tags: ['client_roles'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        client: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: type('string.uuid'),
        'is_active?': type('boolean').describe(
          'Designates whether this Client Role should be treated as active.',
        ),
        'is_manager?': type('boolean'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        user: type('string.url'),
      }),
    ),
  getClientRolesId: oc
    .route({ method: 'GET', path: '/client_roles/{id}/', tags: ['client_roles'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putClientRolesId: oc
    .route({ method: 'PUT', path: '/client_roles/{id}/', tags: ['client_roles'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        client: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_active?': type('boolean').describe(
          'Designates whether this Client Role should be treated as active.',
        ),
        'is_manager?': type('boolean'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        user: type('string.url'),
      }),
    ),
  patchClientRolesId: oc
    .route({ method: 'PATCH', path: '/client_roles/{id}/', tags: ['client_roles'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'client?': type('string.url'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_active?': type('boolean').describe(
          'Designates whether this Client Role should be treated as active.',
        ),
        'is_manager?': type('boolean'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
        'user?': type('string.url'),
      }),
    ),
  postClientRolesIdNotify: oc
    .route({ method: 'POST', path: '/client_roles/{id}/notify/', tags: ['client_roles'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        client: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'is_active?': type('boolean').describe(
          'Designates whether this Client Role should be treated as active.',
        ),
        'is_manager?': type('boolean'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        user: type('string.url'),
      }),
    ),
  getClients: oc.route({ method: 'GET', path: '/clients/', tags: ['clients'] }).input(
    type({
      'account?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'slug?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postClients: oc
    .route({ method: 'POST', path: '/clients/', tags: ['clients'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'archived?': type('boolean'),
        contact_addresses: type(type({ '[string]': 'unknown' })).array(),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getClientsId: oc
    .route({ method: 'GET', path: '/clients/{id}/', tags: ['clients'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putClientsId: oc
    .route({ method: 'PUT', path: '/clients/{id}/', tags: ['clients'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'archived?': type('boolean'),
        contact_addresses: type(type({ '[string]': 'unknown' })).array(),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        slug: type('string').and(/^[-a-zA-Z0-9_]+$/),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  patchClientsId: oc
    .route({ method: 'PATCH', path: '/clients/{id}/', tags: ['clients'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'archived?': type('boolean'),
        'contact_addresses?': type(type({ '[string]': 'unknown' })).array(),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'slug?': type('string').and(/^[-a-zA-Z0-9_]+$/),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
      }),
    ),
  getConfigurations: oc
    .route({ method: 'GET', path: '/configurations/', tags: ['configurations'] })
    .input(
      type({
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'account?': type('string'),
        'address__apartment_number?': type('string'),
        'address__apartment_number__icontains?': type('string'),
        'address__apartment_number__iexact?': type('string'),
        'address__apartment_number__iregex?': type('string'),
        'address__apartment_number__istartswith?': type('string'),
        'address__apartment_number__search?': type('string'),
        'address__city?': type('string'),
        'address__city__icontains?': type('string'),
        'address__city__iexact?': type('string'),
        'address__city__iregex?': type('string'),
        'address__city__istartswith?': type('string'),
        'address__city__search?': type('string'),
        'address__country?': type('string'),
        'address__country__icontains?': type('string'),
        'address__country__iexact?': type('string'),
        'address__country__iregex?': type('string'),
        'address__country__istartswith?': type('string'),
        'address__country__search?': type('string'),
        'address__country_code?': type('string'),
        'address__country_code__icontains?': type('string'),
        'address__country_code__iexact?': type('string'),
        'address__country_code__iregex?': type('string'),
        'address__country_code__istartswith?': type('string'),
        'address__country_code__search?': type('string'),
        'address__formatted_address?': type('string'),
        'address__formatted_address__icontains?': type('string'),
        'address__formatted_address__iexact?': type('string'),
        'address__formatted_address__iregex?': type('string'),
        'address__formatted_address__istartswith?': type('string'),
        'address__formatted_address__search?': type('string'),
        'address__postal_code?': type('string'),
        'address__postal_code__icontains?': type('string'),
        'address__postal_code__iexact?': type('string'),
        'address__postal_code__iregex?': type('string'),
        'address__postal_code__istartswith?': type('string'),
        'address__postal_code__search?': type('string'),
        'address__state?': type('string'),
        'address__state__icontains?': type('string'),
        'address__state__iexact?': type('string'),
        'address__state__iregex?': type('string'),
        'address__state__istartswith?': type('string'),
        'address__state__search?': type('string'),
        'address__street?': type('string'),
        'address__street__icontains?': type('string'),
        'address__street__iexact?': type('string'),
        'address__street__iregex?': type('string'),
        'address__street__istartswith?': type('string'),
        'address__street__search?': type('string'),
        'contact__company?': type('string'),
        'contact__company__icontains?': type('string'),
        'contact__company__iexact?': type('string'),
        'contact__company__iregex?': type('string'),
        'contact__company__istartswith?': type('string'),
        'contact__company__search?': type('string'),
        'contact__emails__contained_by?': type('string'),
        'contact__emails__contains?': type('string'),
        'contact__emails__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__emails__overlap?': type('string'),
        'contact__name?': type('string'),
        'contact__notes?': type('string'),
        'contact__notes__icontains?': type('string'),
        'contact__notes__iexact?': type('string'),
        'contact__notes__iregex?': type('string'),
        'contact__notes__istartswith?': type('string'),
        'contact__notes__search?': type('string'),
        'contact__phones__contained_by?': type('string'),
        'contact__phones__contains?': type('string'),
        'contact__phones__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__phones__overlap?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'fields?': type('string'),
        'format?': type("'json' | 'xlsx'"),
        'is_orderer?': type('string'),
        'is_receiver?': type('string'),
        'ordering?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source?': type('string'),
        'sourcecontact__name__icontains?': type('string'),
        'sourcecontact__name__iexact?': type('string'),
        'sourcecontact__name__iregex?': type('string'),
        'sourcecontact__name__istartswith?': type('string'),
        'sourcecontact__name__search?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
      }),
    ),
  getContactAddressImport: oc
    .route({ method: 'GET', path: '/contact_address_import/', tags: ['contact_address_import'] })
    .input(
      type({
        'account?': type('string'),
        'completed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__gt?': type('string'),
        'completed_at__gt_or_isnull?': type('string'),
        'completed_at__gte?': type('string'),
        'completed_at__gte_or_isnull?': type('string'),
        'completed_at__lt?': type('string'),
        'completed_at__lt_or_isnull?': type('string'),
        'completed_at__lte?': type('string'),
        'completed_at__lte_or_isnull?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'failed_at__gt?': type('string'),
        'failed_at__gt_or_isnull?': type('string'),
        'failed_at__gte?': type('string'),
        'failed_at__gte_or_isnull?': type('string'),
        'failed_at__lt?': type('string'),
        'failed_at__lt_or_isnull?': type('string'),
        'failed_at__lte?': type('string'),
        'failed_at__lte_or_isnull?': type('string'),
        'format?': type("'json' | 'xlsx'"),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'started_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'started_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'started_at__gt?': type('string'),
        'started_at__gt_or_isnull?': type('string'),
        'started_at__gte?': type('string'),
        'started_at__gte_or_isnull?': type('string'),
        'started_at__lt?': type('string'),
        'started_at__lt_or_isnull?': type('string'),
        'started_at__lte?': type('string'),
        'started_at__lte_or_isnull?': type('string'),
        'state?': type("'pending' | 'started' | 'completed' | 'failed'"),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        celery_task_id: type('string'),
        completed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        contact_addresses_created: type('string.url[]'),
        contact_addresses_data: type(type({ '[string]': 'unknown' })).array(),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: type('string.url'),
        errors: type({ '[string]': 'unknown' }),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: type('string.uuid'),
        started_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: TasksBackgroundImportStateEnumSchema,
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getContactAddressImportId: oc
    .route({
      method: 'GET',
      path: '/contact_address_import/{id}/',
      tags: ['contact_address_import'],
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getContactAddresses: oc
    .route({ method: 'GET', path: '/contact_addresses/', tags: ['contact_addresses'] })
    .input(
      type({
        'account?': type('string'),
        'address__apartment_number?': type('string'),
        'address__apartment_number__icontains?': type('string'),
        'address__apartment_number__iexact?': type('string'),
        'address__apartment_number__iregex?': type('string'),
        'address__apartment_number__istartswith?': type('string'),
        'address__apartment_number__search?': type('string'),
        'address__city?': type('string'),
        'address__city__icontains?': type('string'),
        'address__city__iexact?': type('string'),
        'address__city__iregex?': type('string'),
        'address__city__istartswith?': type('string'),
        'address__city__search?': type('string'),
        'address__country?': type('string'),
        'address__country__icontains?': type('string'),
        'address__country__iexact?': type('string'),
        'address__country__iregex?': type('string'),
        'address__country__istartswith?': type('string'),
        'address__country__search?': type('string'),
        'address__country_code?': type('string'),
        'address__country_code__icontains?': type('string'),
        'address__country_code__iexact?': type('string'),
        'address__country_code__iregex?': type('string'),
        'address__country_code__istartswith?': type('string'),
        'address__country_code__search?': type('string'),
        'address__formatted_address?': type('string'),
        'address__formatted_address__icontains?': type('string'),
        'address__formatted_address__iexact?': type('string'),
        'address__formatted_address__iregex?': type('string'),
        'address__formatted_address__istartswith?': type('string'),
        'address__formatted_address__search?': type('string'),
        'address__postal_code?': type('string'),
        'address__postal_code__icontains?': type('string'),
        'address__postal_code__iexact?': type('string'),
        'address__postal_code__iregex?': type('string'),
        'address__postal_code__istartswith?': type('string'),
        'address__postal_code__search?': type('string'),
        'address__state?': type('string'),
        'address__state__icontains?': type('string'),
        'address__state__iexact?': type('string'),
        'address__state__iregex?': type('string'),
        'address__state__istartswith?': type('string'),
        'address__state__search?': type('string'),
        'address__street?': type('string'),
        'address__street__icontains?': type('string'),
        'address__street__iexact?': type('string'),
        'address__street__iregex?': type('string'),
        'address__street__istartswith?': type('string'),
        'address__street__search?': type('string'),
        'client?': type('string'),
        'contact__company?': type('string'),
        'contact__company__icontains?': type('string'),
        'contact__company__iexact?': type('string'),
        'contact__company__iregex?': type('string'),
        'contact__company__istartswith?': type('string'),
        'contact__company__search?': type('string'),
        'contact__emails__contained_by?': type('string'),
        'contact__emails__contains?': type('string'),
        'contact__emails__icontains?': type('string'),
        'contact__emails__iexact?': type('string'),
        'contact__emails__iregex?': type('string'),
        'contact__emails__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__emails__istartswith?': type('string'),
        'contact__emails__overlap?': type('string'),
        'contact__emails__search?': type('string'),
        'contact__name?': type('string'),
        'contact__name__icontains?': type('string'),
        'contact__name__iexact?': type('string'),
        'contact__name__iregex?': type('string'),
        'contact__name__istartswith?': type('string'),
        'contact__name__search?': type('string'),
        'contact__notes?': type('string'),
        'contact__notes__icontains?': type('string'),
        'contact__notes__iexact?': type('string'),
        'contact__notes__iregex?': type('string'),
        'contact__notes__istartswith?': type('string'),
        'contact__notes__search?': type('string'),
        'contact__phones__contained_by?': type('string'),
        'contact__phones__contains?': type('string'),
        'contact__phones__icontains?': type('string'),
        'contact__phones__iexact?': type('string'),
        'contact__phones__iregex?': type('string'),
        'contact__phones__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__phones__istartswith?': type('string'),
        'contact__phones__overlap?': type('string'),
        'contact__phones__search?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'is_orderer?': type('string'),
        'is_receiver?': type('string'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'source?': type('string'),
        'source__icontains?': type('string'),
        'source__iexact?': type('string'),
        'source__iregex?': type('string'),
        'source__istartswith?': type('string'),
        'source__search?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        address: NestedAddressSchema,
        'client?': type('string.url'),
        contact: NestedContactSchema,
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        id: type('string.uuid'),
        'is_orderer?': type('boolean'),
        'is_receiver?': type('boolean'),
        'source?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getContactAddressesId: oc
    .route({ method: 'GET', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putContactAddressesId: oc
    .route({ method: 'PUT', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        address: NestedAddressSchema,
        'client?': type('string.url'),
        contact: NestedContactSchema,
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'is_orderer?': type('boolean'),
        'is_receiver?': type('boolean'),
        'source?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  patchContactAddressesId: oc
    .route({ method: 'PATCH', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'address?': NestedAddressSchema,
        'client?': type('string.url'),
        'contact?': NestedContactSchema,
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'is_orderer?': type('boolean'),
        'is_receiver?': type('boolean'),
        'source?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
      }),
    ),
  getDevices: oc.route({ method: 'GET', path: '/devices/', tags: ['devices'] }).input(
    type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'user?': type('string'),
      'user__account_roles__account?': type('string'),
    }),
  ),
  postDevices: oc
    .route({ method: 'POST', path: '/devices/', tags: ['devices'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        'battery_level?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
        'brand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'build_number?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'device_country?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
          ),
        ).or('null'),
        'device_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'device_locale?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'free_disk_storage?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow(
              (data, ctx) =>
                data >= -9223372036854775808n || ctx.mustBe('at least -9223372036854775808'),
            )
            .narrow(
              (data, ctx) =>
                data <= 9223372036854775808n || ctx.mustBe('at most 9223372036854775808'),
            ),
        ).or('null'),
        id: type('string.uuid'),
        'ios_app_tracking_permission?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'is_charging?': type('boolean | null'),
        'location_permission?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'manufacturer?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'model?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'motion_permission?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'notification_permission?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'readable_version?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'system_name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'system_version?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'timezone?': type(TimezoneEnumSchema).or(BlankEnumSchema),
        url: type('string.url'),
        user: type('string.url'),
        'version?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
      }),
    ),
  getDevicesId: oc
    .route({ method: 'GET', path: '/devices/{id}/', tags: ['devices'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getDocsSchema: oc
    .route({
      method: 'GET',
      path: '/docs/schema/',
      tags: ['docs'],
      description:
        'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
    })
    .input(
      type({
        'format?': type("'json' | 'yaml'"),
        'lang?': type(
          "'de' | 'en' | 'es' | 'et' | 'fi' | 'fr' | 'it' | 'lt' | 'lv' | 'pl' | 'ru' | 'sv'",
        ),
      }),
    ),
  getDocuments: oc.route({ method: 'GET', path: '/documents/', tags: ['documents'] }).input(
    type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'created_by?': type('string.uuid'),
      'created_by__in?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'filename__icontains?': type('string'),
      'filename__iexact?': type('string'),
      'filename__iregex?': type('string'),
      'filename__istartswith?': type('string'),
      'filename__search?': type('string'),
      'format?': type("'json' | 'xlsx'"),
      'mimetype?': type('string'),
      'order?': type('string'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'source?': type("'web' | 'mobile' | 'integration'"),
      'task?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postDocuments: oc
    .route({ method: 'POST', path: '/documents/', tags: ['documents'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: type('string.url'),
        'description?': type('string'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        file: type('string.url'),
        file_name: type('string'),
        'file_upload?': type('string.url | null'),
        id: type('string.uuid'),
        mimetype: type('string'),
        'order?': type('string.url | null'),
        'source?': type(type(type(SourceEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        'task?': type('string.url | null'),
        thumbnail: type('string.url'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'visible_to_client?': type('boolean'),
        'visible_to_worker?': type('boolean'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        documents: type('string.url[]'),
      }),
    ),
  getDocumentsId: oc
    .route({ method: 'GET', path: '/documents/{id}/', tags: ['documents'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  deleteDocumentsId: oc
    .route({
      method: 'DELETE',
      path: '/documents/{id}/',
      tags: ['documents'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getEmails: oc.route({ method: 'GET', path: '/emails/', tags: ['emails'] }).input(
    type({
      'account?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_id?': type('string'),
      'external_id__icontains?': type('string'),
      'failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__gt?': type('string'),
      'failed_at__gt_or_isnull?': type('string'),
      'failed_at__gte?': type('string'),
      'failed_at__gte_or_isnull?': type('string'),
      'failed_at__lt?': type('string'),
      'failed_at__lt_or_isnull?': type('string'),
      'failed_at__lte?': type('string'),
      'failed_at__lte_or_isnull?': type('string'),
      'format?': type("'json' | 'xlsx'"),
      'from_email?': type('string'),
      'from_email__icontains?': type('string'),
      'id?': type('string'),
      'message?': type('string'),
      'message__icontains?': type('string'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'received_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'received_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'received_at__gt?': type('string'),
      'received_at__gt_or_isnull?': type('string'),
      'received_at__gte?': type('string'),
      'received_at__gte_or_isnull?': type('string'),
      'received_at__lt?': type('string'),
      'received_at__lt_or_isnull?': type('string'),
      'received_at__lte?': type('string'),
      'received_at__lte_or_isnull?': type('string'),
      'reply_to_email?': type('string'),
      'reply_to_email__icontains?': type('string'),
      'search?': type('string'),
      'sent_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__gt?': type('string'),
      'sent_at__gt_or_isnull?': type('string'),
      'sent_at__gte?': type('string'),
      'sent_at__gte_or_isnull?': type('string'),
      'sent_at__lt?': type('string'),
      'sent_at__lt_or_isnull?': type('string'),
      'sent_at__lte?': type('string'),
      'sent_at__lte_or_isnull?': type('string'),
      'state?': type("'queued' | 'over_quota' | 'sent' | 'failed' | 'received'"),
      'state__in?': type('string'),
      'subject?': type('string'),
      'subject__icontains?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postEmails: oc
    .route({ method: 'POST', path: '/emails/', tags: ['emails'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
        ),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'from_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        id: type('string.uuid'),
        message: type('string'),
        notification: type('string.url'),
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reply_to_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        sender: type('string.url'),
        sent_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: EmailStateEnumSchema,
        subject: type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'to_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        url: type('string.url'),
      }),
    ),
  getEmailsId: oc
    .route({ method: 'GET', path: '/emails/{id}/', tags: ['emails'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putEmailsId: oc
    .route({ method: 'PUT', path: '/emails/{id}/', tags: ['emails'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
        ),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'from_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        message: type('string'),
        notification: type('string.url'),
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reply_to_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        sender: type('string.url'),
        sent_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: EmailStateEnumSchema,
        subject: type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'to_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        url: type('string.url'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchEmailsId: oc
    .route({ method: 'PATCH', path: '/emails/{id}/', tags: ['emails'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
        ),
        'failed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'from_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'message?': type('string'),
        'notification?': type('string.url'),
        'received_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reply_to_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'sender?': type('string.url'),
        'sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': EmailStateEnumSchema,
        'subject?': type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'to_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'url?': type('string.url'),
      }),
    ),
  postEmailsIdResend: oc
    .route({ method: 'POST', path: '/emails/{id}/resend/', tags: ['emails'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
        ),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'from_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        message: type('string'),
        notification: type('string.url'),
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reply_to_email?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        sender: type('string.url'),
        sent_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: EmailStateEnumSchema,
        subject: type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
        'to_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        url: type('string.url'),
      }),
    ),
  getExports: oc.route({ method: 'GET', path: '/exports/', tags: ['exports'] }).input(
    type({
      'account?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postExports: oc
    .route({ method: 'POST', path: '/exports/', tags: ['exports'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        export_model: ExportModelEnumSchema,
        'field_names?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ).or('null'),
        id: type('string.uuid'),
        link: type('string.url'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getExportsId: oc
    .route({ method: 'GET', path: '/exports/{id}/', tags: ['exports'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putExportsId: oc
    .route({ method: 'PUT', path: '/exports/{id}/', tags: ['exports'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        export_model: ExportModelEnumSchema,
        'field_names?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ).or('null'),
        link: type('string.url'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchExportsId: oc
    .route({ method: 'PATCH', path: '/exports/{id}/', tags: ['exports'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'export_model?': ExportModelEnumSchema,
        'field_names?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ).or('null'),
        'link?': type('string.url'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
      }),
    ),
  getFileUploads: oc.route({ method: 'GET', path: '/file_uploads/', tags: ['file_uploads'] }).input(
    type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'created_by?': type('string.uuid'),
      'created_by__in?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'filename__icontains?': type('string'),
      'filename__iexact?': type('string'),
      'filename__iregex?': type('string'),
      'filename__istartswith?': type('string'),
      'filename__search?': type('string'),
      'format?': type("'json' | 'xlsx'"),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'source?': type("'web' | 'mobile' | 'integration'"),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postFileUploads: oc
    .route({ method: 'POST', path: '/file_uploads/', tags: ['file_uploads'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: type('string.url'),
        file: type('string.url'),
        file_name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        file_type: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        id: type('string.uuid'),
        s3_signature: type(type({ '[string]': 'unknown' })).or('null'),
        'source?': type(type(type(SourceEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getFileUploadsId: oc
    .route({ method: 'GET', path: '/file_uploads/{id}/', tags: ['file_uploads'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getFormrules: oc.route({ method: 'GET', path: '/formrules/', tags: ['formrules'] }).input(
    type({
      'account?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  ),
  postFormrules: oc
    .route({ method: 'POST', path: '/formrules/', tags: ['formrules'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        edit_url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        id: type('string.uuid'),
        'is_active?': type('boolean'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'pdf_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
        rules: type({ '[string]': 'unknown' }),
        url: type('string.url'),
        'view_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
      }),
    ),
  getFormrulesId: oc
    .route({ method: 'GET', path: '/formrules/{id}/', tags: ['formrules'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putFormrulesId: oc
    .route({ method: 'PUT', path: '/formrules/{id}/', tags: ['formrules'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        edit_url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_active?': type('boolean'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'pdf_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
        rules: type({ '[string]': 'unknown' }),
        url: type('string.url'),
        'view_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchFormrulesId: oc
    .route({ method: 'PATCH', path: '/formrules/{id}/', tags: ['formrules'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'edit_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'is_active?': type('boolean'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'pdf_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
        'rules?': type({ '[string]': 'unknown' }),
        'url?': type('string.url'),
        'view_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
      }),
    ),
  postIntegrations: oc
    .route({ method: 'POST', path: '/integrations/', tags: ['integrations'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        id: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'notes?': type('string'),
        user: type('string.url'),
      }),
    ),
  getMetafields: oc.route({ method: 'GET', path: '/metafields/', tags: ['metafields'] }).input(
    type({
      'account?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'is_editable?': type('string'),
      'is_editable_assignee?': type('string'),
      'is_persistent?': type('string'),
      'is_required?': type('string'),
      'is_searchable?': type('string'),
      'key?': type('string'),
      'label?': type('string'),
      'namespace?': type('string'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'show_in_detail_view?': type('string'),
      'show_in_list_view?': type('string'),
      'show_in_mobile_app?': type('string'),
      'show_in_pod?': type('string'),
      'show_when_task_type_assignment?': type('string'),
      'show_when_task_type_drop_off?': type('string'),
      'show_when_task_type_pick_up?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
      'value_type?': type("'string' | 'integer' | 'decimal' | 'choice'"),
    }),
  ),
  postMetafields: oc
    .route({ method: 'POST', path: '/metafields/', tags: ['metafields'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'choices?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ).or('null'),
        'choices_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        field_name: type('string'),
        id: type('string.uuid'),
        'is_editable?': type('boolean').describe('Editable by manager'),
        'is_editable_assignee?': type('boolean').describe('Editable by assignee'),
        'is_persistent?': type('boolean').describe(
          'Metadata, that will be copied to on recurrence.',
        ),
        'is_required?': type('boolean'),
        'is_searchable?': type('boolean'),
        key: type('string')
          .and(/[a-z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'namespace?': type('string')
          .and(/[a-z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'ordering?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'show_in_detail_view?': type('boolean'),
        'show_in_list_view?': type('boolean'),
        'show_in_mobile_app?': type('boolean'),
        'show_in_pod?': type('boolean'),
        'show_when_task_type_assignment?': type('boolean'),
        'show_when_task_type_drop_off?': type('boolean'),
        'show_when_task_type_pick_up?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'value_type?': ValueTypeEnumSchema,
      }),
    ),
  getMetafieldsId: oc
    .route({ method: 'GET', path: '/metafields/{id}/', tags: ['metafields'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putMetafieldsId: oc
    .route({ method: 'PUT', path: '/metafields/{id}/', tags: ['metafields'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'choices?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ).or('null'),
        'choices_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        field_name: type('string'),
        'is_editable?': type('boolean').describe('Editable by manager'),
        'is_editable_assignee?': type('boolean').describe('Editable by assignee'),
        'is_persistent?': type('boolean').describe(
          'Metadata, that will be copied to on recurrence.',
        ),
        'is_required?': type('boolean'),
        'is_searchable?': type('boolean'),
        key: type('string')
          .and(/[a-z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'namespace?': type('string')
          .and(/[a-z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'ordering?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'show_in_detail_view?': type('boolean'),
        'show_in_list_view?': type('boolean'),
        'show_in_mobile_app?': type('boolean'),
        'show_in_pod?': type('boolean'),
        'show_when_task_type_assignment?': type('boolean'),
        'show_when_task_type_drop_off?': type('boolean'),
        'show_when_task_type_pick_up?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'value_type?': ValueTypeEnumSchema,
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchMetafieldsId: oc
    .route({ method: 'PATCH', path: '/metafields/{id}/', tags: ['metafields'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'choices?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
            ),
          ).array(),
        ).or('null'),
        'choices_url?': type(
          type('string.url').narrow(
            (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
          ),
        ).or('null'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'field_name?': type('string'),
        'is_editable?': type('boolean').describe('Editable by manager'),
        'is_editable_assignee?': type('boolean').describe('Editable by assignee'),
        'is_persistent?': type('boolean').describe(
          'Metadata, that will be copied to on recurrence.',
        ),
        'is_required?': type('boolean'),
        'is_searchable?': type('boolean'),
        'key?': type('string')
          .and(/[a-z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'label?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'namespace?': type('string')
          .and(/[a-z0-9]+$/)
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        'ordering?': type('number.integer >= 0 & number.integer <= 2147483647'),
        'show_in_detail_view?': type('boolean'),
        'show_in_list_view?': type('boolean'),
        'show_in_mobile_app?': type('boolean'),
        'show_in_pod?': type('boolean'),
        'show_when_task_type_assignment?': type('boolean'),
        'show_when_task_type_drop_off?': type('boolean'),
        'show_when_task_type_pick_up?': type('boolean'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
        'value_type?': ValueTypeEnumSchema,
      }),
    ),
  getNotificationTemplates: oc
    .route({ method: 'GET', path: '/notification_templates/', tags: ['notification_templates'] })
    .input(
      type({
        'account?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'event?': type(
          "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
        ),
        'format?': type("'json' | 'xlsx'"),
        'is_active?': type('string'),
        'name?': type('string'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recipient?': type("'account' | 'assignee' | 'orderer' | 'contact' | 'client'"),
        'search?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'via_app?': type('string'),
        'via_email?': type('string'),
        'via_sms?': type('string'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email_reply_to?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'event?': type(EventEnumSchema).or(BlankEnumSchema),
        id: type('string.uuid'),
        'is_active?': type('boolean'),
        message: type('string'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'phones?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        'recipient?': type(
          type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'scheduled_time_change?': type('boolean'),
        'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
        'task_category?': type(
          type(type(TaskCategoryEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'via_app?': type('boolean'),
        'via_email?': type('boolean'),
        'via_sms?': type('boolean'),
      }),
    ),
  getNotificationTemplatesId: oc
    .route({
      method: 'GET',
      path: '/notification_templates/{id}/',
      tags: ['notification_templates'],
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putNotificationTemplatesId: oc
    .route({
      method: 'PUT',
      path: '/notification_templates/{id}/',
      tags: ['notification_templates'],
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email_reply_to?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'event?': type(EventEnumSchema).or(BlankEnumSchema),
        'is_active?': type('boolean'),
        message: type('string'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'phones?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        'recipient?': type(
          type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'scheduled_time_change?': type('boolean'),
        'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
        'task_category?': type(
          type(type(TaskCategoryEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'via_app?': type('boolean'),
        'via_email?': type('boolean'),
        'via_sms?': type('boolean'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchNotificationTemplatesId: oc
    .route({
      method: 'PATCH',
      path: '/notification_templates/{id}/',
      tags: ['notification_templates'],
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'email_reply_to?': type('string.email').narrow(
          (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
        ),
        'emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'event?': type(EventEnumSchema).or(BlankEnumSchema),
        'is_active?': type('boolean'),
        'message?': type('string'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'phones?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        'recipient?': type(
          type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'scheduled_time_change?': type('boolean'),
        'state?': type(TaskStateEnumSchema).or(BlankEnumSchema),
        'task_category?': type(
          type(type(TaskCategoryEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
        'via_app?': type('boolean'),
        'via_email?': type('boolean'),
        'via_sms?': type('boolean'),
      }),
    ),
  postNotificationTemplatesIdRender: oc
    .route({
      method: 'POST',
      path: '/notification_templates/{id}/render/',
      tags: ['notification_templates'],
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        task: type('string.url'),
      }),
    ),
  getNotifications: oc
    .route({ method: 'GET', path: '/notifications/', tags: ['notifications'] })
    .input(
      type({
        'account?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'event?': type(
          "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
        ),
        'format?': type("'json' | 'xlsx'"),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'recipient?': type("'account' | 'assignee' | 'orderer' | 'contact' | 'client'"),
        'search?': type('string'),
        'sent_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sent_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'sent_at__gt?': type('string'),
        'sent_at__gt_or_isnull?': type('string'),
        'sent_at__gte?': type('string'),
        'sent_at__gte_or_isnull?': type('string'),
        'sent_at__lt?': type('string'),
        'sent_at__lt_or_isnull?': type('string'),
        'sent_at__lte?': type('string'),
        'sent_at__lte_or_isnull?': type('string'),
        'task?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'via_app?': type('string'),
        'via_email?': type('string'),
        'via_sms?': type('string'),
      }),
    ),
  postNotifications: oc
    .route({ method: 'POST', path: '/notifications/', tags: ['notifications'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        'add_tracking_link?': type('boolean'),
        'assignee_proximity?': type(
          type(type(AssigneeProximityEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'emails?': type('string.email[] | null'),
        'event?': type(type(type(EventEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        id: type('string.uuid'),
        'message?': type('string'),
        method: MethodEnumSchema,
        'phones?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        'recipient?': type(
          type(type(RecipientEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema),
        ).or('null'),
        'sent_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        sms_count: type('number.integer'),
        'state?': type(type(type(TaskStateEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        task: type('string.url'),
        'template?': type('string.url | null'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        via_app: type('boolean'),
        via_email: type('boolean'),
        via_sms: type('boolean'),
      }),
    ),
  getNotificationsId: oc
    .route({ method: 'GET', path: '/notifications/{id}/', tags: ['notifications'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getOrders: oc.route({ method: 'GET', path: '/orders/', tags: ['orders'] }).input(
    type({
      'account?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'external_id?': type('string'),
      'id?': type('string'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'reference?': type('string'),
      'search?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postOrders: oc
    .route({ method: 'POST', path: '/orders/', tags: ['orders'], successStatus: 201 })
    .input(OrderSerializerV2Schema),
  getOrdersId: oc
    .route({ method: 'GET', path: '/orders/{id}/', tags: ['orders'] })
    .input(type({ id: type('string.uuid') })),
  putOrdersId: oc
    .route({ method: 'PUT', path: '/orders/{id}/', tags: ['orders'] })
    .input(
      type({
        id: type('string.uuid'),
        account: type('string.url'),
        'auto_assign?': type('boolean'),
        'client?': type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: type('string.url'),
        'description?': type('string'),
        documents: type('string.url[]'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'orderer?': NestedContactSchema,
        'reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'tasks?': type('string.url[]'),
        'tasks_data?': type(TaskSerializerV2Schema).array(),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  patchOrdersId: oc
    .route({ method: 'PATCH', path: '/orders/{id}/', tags: ['orders'] })
    .input(
      type({
        id: type('string.uuid'),
        'account?': type('string.url'),
        'auto_assign?': type('boolean'),
        'client?': type('string.url'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': type('string.url'),
        'description?': type('string'),
        'documents?': type('string.url[]'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'orderer?': NestedContactSchema,
        'reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'tasks?': type('string.url[]'),
        'tasks_data?': type(TaskSerializerV2Schema).array(),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        new_password1: type('string'),
        new_password2: type('string'),
        old_password: type('string'),
      }),
    ),
  postPasswordReset: oc
    .route({
      method: 'POST',
      path: '/password_reset/',
      tags: ['password_reset'],
      successStatus: 201,
    })
    .input(type({ 'format?': type("'json' | 'xlsx'"), email: type('string.email') })),
  postPasswordResetConfirm: oc
    .route({
      method: 'POST',
      path: '/password_reset_confirm/',
      tags: ['password_reset_confirm'],
      successStatus: 201,
    })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        new_password1: type('string'),
        new_password2: type('string'),
        token: type('string'),
        uidb64: type('string'),
      }),
    ),
  getPushNotifications: oc
    .route({ method: 'GET', path: '/push_notifications/', tags: ['push_notifications'] })
    .input(
      type({
        'account?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'event?': type(
          "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
        ),
        'event__in?': type('string'),
        'external_id?': type('string'),
        'external_id__icontains?': type('string'),
        'failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'failed_at__gt?': type('string'),
        'failed_at__gt_or_isnull?': type('string'),
        'failed_at__gte?': type('string'),
        'failed_at__gte_or_isnull?': type('string'),
        'failed_at__lt?': type('string'),
        'failed_at__lt_or_isnull?': type('string'),
        'failed_at__lte?': type('string'),
        'failed_at__lte_or_isnull?': type('string'),
        'format?': type("'json' | 'xlsx'"),
        'id?': type('string'),
        'message?': type('string'),
        'message__icontains?': type('string'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pending_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pending_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'pending_at__gt?': type('string'),
        'pending_at__gt_or_isnull?': type('string'),
        'pending_at__gte?': type('string'),
        'pending_at__gte_or_isnull?': type('string'),
        'pending_at__lt?': type('string'),
        'pending_at__lt_or_isnull?': type('string'),
        'pending_at__lte?': type('string'),
        'pending_at__lte_or_isnull?': type('string'),
        'search?': type('string'),
        'state?': type("'queued' | 'pending' | 'failed' | 'sent'"),
        'state__in?': type('string'),
        'subject?': type('string'),
        'subject__icontains?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error?': type('string | null'),
        'event?': type(type(type(EventEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        'external_id?': type('string.uuid | null'),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: type('string.uuid'),
        message: type('string'),
        notification: type('string.url'),
        pending_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        recipient: type('string.url'),
        sent_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: PushNotificationStateEnumSchema,
        'subject?': type('string'),
        task: type('string.url'),
        url: type('string.url'),
      }),
    ),
  getPushNotificationsId: oc
    .route({ method: 'GET', path: '/push_notifications/{id}/', tags: ['push_notifications'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putPushNotificationsId: oc
    .route({ method: 'PUT', path: '/push_notifications/{id}/', tags: ['push_notifications'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error?': type('string | null'),
        'event?': type(type(type(EventEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        'external_id?': type('string.uuid | null'),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        message: type('string'),
        notification: type('string.url'),
        pending_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        recipient: type('string.url'),
        sent_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: PushNotificationStateEnumSchema,
        'subject?': type('string'),
        task: type('string.url'),
        url: type('string.url'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchPushNotificationsId: oc
    .route({ method: 'PATCH', path: '/push_notifications/{id}/', tags: ['push_notifications'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error?': type('string | null'),
        'event?': type(type(type(EventEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        'external_id?': type('string.uuid | null'),
        'failed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'message?': type('string'),
        'notification?': type('string.url'),
        'pending_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'recipient?': type('string.url'),
        'sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': PushNotificationStateEnumSchema,
        'subject?': type('string'),
        'task?': type('string.url'),
        'url?': type('string.url'),
      }),
    ),
  postPushNotificationsIdResend: oc
    .route({
      method: 'POST',
      path: '/push_notifications/{id}/resend/',
      tags: ['push_notifications'],
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error?': type('string | null'),
        'event?': type(type(type(EventEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        'external_id?': type('string.uuid | null'),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        message: type('string'),
        notification: type('string.url'),
        pending_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        recipient: type('string.url'),
        sent_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: PushNotificationStateEnumSchema,
        'subject?': type('string'),
        task: type('string.url'),
        url: type('string.url'),
      }),
    ),
  getRecurrences: oc.route({ method: 'GET', path: '/recurrences/', tags: ['recurrences'] }).input(
    type({
      'account?': type('string.uuid'),
      'account__in?': type('string'),
      'assign_worker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'assignee?': type('string.uuid'),
      'assignee__in?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'created_by?': type('string.uuid'),
      'created_by__in?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_active?': type('string'),
      'last_errored_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_errored_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_errored_at__gt?': type('string'),
      'last_errored_at__gt_or_isnull?': type('string'),
      'last_errored_at__gte?': type('string'),
      'last_errored_at__gte_or_isnull?': type('string'),
      'last_errored_at__lt?': type('string'),
      'last_errored_at__lt_or_isnull?': type('string'),
      'last_errored_at__lte?': type('string'),
      'last_errored_at__lte_or_isnull?': type('string'),
      'last_recurred_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_recurred_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_recurred_at__gt?': type('string'),
      'last_recurred_at__gt_or_isnull?': type('string'),
      'last_recurred_at__gte?': type('string'),
      'last_recurred_at__gte_or_isnull?': type('string'),
      'last_recurred_at__lt?': type('string'),
      'last_recurred_at__lt_or_isnull?': type('string'),
      'last_recurred_at__lte?': type('string'),
      'last_recurred_at__lte_or_isnull?': type('string'),
      'last_scheduled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_scheduled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'last_scheduled_at__gt?': type('string'),
      'last_scheduled_at__gt_or_isnull?': type('string'),
      'last_scheduled_at__gte?': type('string'),
      'last_scheduled_at__gte_or_isnull?': type('string'),
      'last_scheduled_at__lt?': type('string'),
      'last_scheduled_at__lt_or_isnull?': type('string'),
      'last_scheduled_at__lte?': type('string'),
      'last_scheduled_at__lte_or_isnull?': type('string'),
      'next_scheduled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'next_scheduled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'next_scheduled_at__gt?': type('string'),
      'next_scheduled_at__gt_or_isnull?': type('string'),
      'next_scheduled_at__gte?': type('string'),
      'next_scheduled_at__gte_or_isnull?': type('string'),
      'next_scheduled_at__lt?': type('string'),
      'next_scheduled_at__lt_or_isnull?': type('string'),
      'next_scheduled_at__lte?': type('string'),
      'next_scheduled_at__lte_or_isnull?': type('string'),
      'order?': type('string.uuid'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'tasks_data__address__formatted_address__exact?': type('string'),
      'tasks_data__address__formatted_address__icontains?': type('string'),
      'tasks_data__address__formatted_address__in?': type('string'),
      'tasks_data__category__exact?': type('string'),
      'tasks_data__category__in?': type('string'),
      'tasks_data__contact__company__exact?': type('string'),
      'tasks_data__contact__company__icontains?': type('string'),
      'tasks_data__contact__company__in?': type('string'),
      'tasks_data__contact__emails__contains?': type('string'),
      'tasks_data__contact__emails__isnull?': type('string'),
      'tasks_data__contact__name__exact?': type('string'),
      'tasks_data__contact__name__icontains?': type('string'),
      'tasks_data__contact__name__in?': type('string'),
      'tasks_data__contact__notes__exact?': type('string'),
      'tasks_data__contact__notes__icontains?': type('string'),
      'tasks_data__contact__phones__contains?': type('string'),
      'tasks_data__contact__phones__isnull?': type('string'),
      'tasks_data__description__icontains?': type('string'),
      'tasks_data__state__exact?': type('string'),
      'tasks_data__state__in?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postRecurrences: oc
    .route({ method: 'POST', path: '/recurrences/', tags: ['recurrences'], successStatus: 201 })
    .input(RecurrenceSchema),
  getRecurrencesId: oc
    .route({ method: 'GET', path: '/recurrences/{id}/', tags: ['recurrences'] })
    .input(type({ id: type('string.uuid') })),
  putRecurrencesId: oc
    .route({ method: 'PUT', path: '/recurrences/{id}/', tags: ['recurrences'] })
    .input(
      type({
        id: type('string.uuid'),
        account: type('string.url'),
        'assignee?': type('string.url | null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: type('string.url'),
        'is_active?': type('boolean'),
        last_recurred_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        last_scheduled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        next_scheduled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        order: type('string.url'),
        rrule: type('string'),
        'tasks_data?': type({ '[string]': 'unknown' }),
        'timezone?': TimezoneEnumSchema,
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  patchRecurrencesId: oc
    .route({ method: 'PATCH', path: '/recurrences/{id}/', tags: ['recurrences'] })
    .input(
      type({
        id: type('string.uuid'),
        'account?': type('string.url'),
        'assignee?': type('string.url | null'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': type('string.url'),
        'is_active?': type('boolean'),
        'last_recurred_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'last_scheduled_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'next_scheduled_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'order?': type('string.url'),
        'rrule?': type('string'),
        'tasks_data?': type({ '[string]': 'unknown' }),
        'timezone?': TimezoneEnumSchema,
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
      }),
    ),
  postRegister: oc
    .route({ method: 'POST', path: '/register/', tags: ['register'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: RegistrationAccountSchema,
        token: type('string'),
        user: RegistrationUserSchema,
      }),
    ),
  getReportsTasksStatesCount: oc
    .route({ method: 'GET', path: '/reports/tasks/states_count/', tags: ['reports'] })
    .input(
      type({
        account: type('string.uuid'),
        'assignee?': type('string.uuid'),
        'assignee__in?': type('string'),
        date_from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        date_until: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'format?': type("'json' | 'xlsx'"),
        'timezone?': type.enumerated(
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
        ),
      }),
    ),
  getReviews: oc.route({ method: 'GET', path: '/reviews/', tags: ['reviews'] }).input(
    type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tracker?': type('string'),
    }),
  ),
  postReviews: oc
    .route({ method: 'POST', path: '/reviews/', tags: ['reviews'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        'comment?': type('string'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: type('string.uuid'),
        last_assignee: type('string.url'),
        last_task: type('string.url'),
        rating: type('number.integer >= 1 & number.integer <= 5'),
        tracker: type('string.url'),
      }),
    ),
  getReviewsId: oc
    .route({ method: 'GET', path: '/reviews/{id}/', tags: ['reviews'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getRouteOptimizations: oc
    .route({ method: 'GET', path: '/route_optimizations/', tags: ['route_optimizations'] })
    .input(
      type({
        'account?': type('string'),
        'assignees__id__in?': type('string'),
        'commited_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'commited_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'commited_at__gt?': type('string'),
        'commited_at__gt_or_isnull?': type('string'),
        'commited_at__gte?': type('string'),
        'commited_at__gte_or_isnull?': type('string'),
        'commited_at__lt?': type('string'),
        'commited_at__lt_or_isnull?': type('string'),
        'commited_at__lte?': type('string'),
        'commited_at__lte_or_isnull?': type('string'),
        'completed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__gt?': type('string'),
        'completed_at__gt_or_isnull?': type('string'),
        'completed_at__gte?': type('string'),
        'completed_at__gte_or_isnull?': type('string'),
        'completed_at__lt?': type('string'),
        'completed_at__lt_or_isnull?': type('string'),
        'completed_at__lte?': type('string'),
        'completed_at__lte_or_isnull?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'failed_at__gt?': type('string'),
        'failed_at__gt_or_isnull?': type('string'),
        'failed_at__gte?': type('string'),
        'failed_at__gte_or_isnull?': type('string'),
        'failed_at__lt?': type('string'),
        'failed_at__lt_or_isnull?': type('string'),
        'failed_at__lte?': type('string'),
        'failed_at__lte_or_isnull?': type('string'),
        'format?': type("'json' | 'xml'"),
        'id?': type('string'),
        'objective?': type("'vehicles' | 'transport_time' | 'completion_time'"),
        'objective__in?': type('string'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ready_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ready_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'ready_at__gt?': type('string'),
        'ready_at__gt_or_isnull?': type('string'),
        'ready_at__gte?': type('string'),
        'ready_at__gte_or_isnull?': type('string'),
        'ready_at__lt?': type('string'),
        'ready_at__lt_or_isnull?': type('string'),
        'ready_at__lte?': type('string'),
        'ready_at__lte_or_isnull?': type('string'),
        'scheduled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_at__gt?': type('string'),
        'scheduled_at__gt_or_isnull?': type('string'),
        'scheduled_at__gte?': type('string'),
        'scheduled_at__gte_or_isnull?': type('string'),
        'scheduled_at__lt?': type('string'),
        'scheduled_at__lt_or_isnull?': type('string'),
        'scheduled_at__lte?': type('string'),
        'scheduled_at__lte_or_isnull?': type('string'),
        'started_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'started_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'started_at__gt?': type('string'),
        'started_at__gt_or_isnull?': type('string'),
        'started_at__gte?': type('string'),
        'started_at__gte_or_isnull?': type('string'),
        'started_at__lt?': type('string'),
        'started_at__lt_or_isnull?': type('string'),
        'started_at__lte?': type('string'),
        'started_at__lte_or_isnull?': type('string'),
        'state?': type("'pending' | 'started' | 'ready' | 'completed' | 'over_quota' | 'failed'"),
        'state__in?': type('string'),
        'total_distance__gt?': type('string'),
        'total_distance__gte?': type('string'),
        'total_distance__lt?': type('string'),
        'total_distance__lte?': type('string'),
        'total_duration__gt?': type('string'),
        'total_duration__gte?': type('string'),
        'total_duration__lt?': type('string'),
        'total_duration__lte?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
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
      type({
        'format?': type("'json' | 'xml'"),
        account: type('string.url'),
        assignees: type('string.url[]'),
        'commit?': type('boolean'),
        commited_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        completed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': type('string.url'),
        'end_location?': type(LocationSchema).or('null'),
        errors: type('string'),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: type('string.uuid'),
        'objective?': type(type(ObjectiveEnumSchema).or(NullEnumSchema)).or('null'),
        ready_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        scheduled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_location?': type(LocationSchema).or('null'),
        'start_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        started_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: RouteOptimizationSerializerV2StateEnumSchema,
        tasks: type('string.url[]'),
        total_distance: type('number.integer'),
        total_duration: type({}),
        'unassign_not_optimal?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getRouteOptimizationsId: oc
    .route({ method: 'GET', path: '/route_optimizations/{id}/', tags: ['route_optimizations'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  postRouteOptimizationsIdCommit: oc
    .route({
      method: 'POST',
      path: '/route_optimizations/{id}/commit/',
      tags: ['route_optimizations'],
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        account: type('string.url'),
        assignees: type('string.url[]'),
        'commit?': type('boolean'),
        commited_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        completed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': type('string.url'),
        'end_location?': type(LocationSchema).or('null'),
        errors: type('string'),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'objective?': type(type(ObjectiveEnumSchema).or(NullEnumSchema)).or('null'),
        ready_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        scheduled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_location?': type(LocationSchema).or('null'),
        'start_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        started_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: RouteOptimizationSerializerV2StateEnumSchema,
        tasks: type('string.url[]'),
        total_distance: type('number.integer'),
        total_duration: type({}),
        'unassign_not_optimal?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getRouteOptimizationsIdResults: oc
    .route({
      method: 'GET',
      path: '/route_optimizations/{id}/results/',
      tags: ['route_optimizations'],
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  getRouteOptimizationsIdRoutes: oc
    .route({
      method: 'GET',
      path: '/route_optimizations/{id}/routes/',
      tags: ['route_optimizations'],
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  postRouteOptimizationsIdRoutes: oc
    .route({
      method: 'POST',
      path: '/route_optimizations/{id}/routes/',
      tags: ['route_optimizations'],
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        account: type('string.url'),
        assignees: type('string.url[]'),
        'commit?': type('boolean'),
        commited_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        completed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': type('string.url'),
        'end_location?': type(LocationSchema).or('null'),
        errors: type('string'),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'objective?': type(type(ObjectiveEnumSchema).or(NullEnumSchema)).or('null'),
        ready_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        scheduled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_location?': type(LocationSchema).or('null'),
        'start_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        started_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: RouteOptimizationSerializerV2StateEnumSchema,
        tasks: type('string.url[]'),
        total_distance: type('number.integer'),
        total_duration: type({}),
        'unassign_not_optimal?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  postRouteOptimizationsIdSchedule: oc
    .route({
      method: 'POST',
      path: '/route_optimizations/{id}/schedule/',
      tags: ['route_optimizations'],
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        account: type('string.url'),
        assignees: type('string.url[]'),
        'commit?': type('boolean'),
        commited_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        completed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': type('string.url'),
        'end_location?': type(LocationSchema).or('null'),
        errors: type('string'),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'objective?': type(type(ObjectiveEnumSchema).or(NullEnumSchema)).or('null'),
        ready_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        scheduled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'start_location?': type(LocationSchema).or('null'),
        'start_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        started_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: RouteOptimizationSerializerV2StateEnumSchema,
        tasks: type('string.url[]'),
        total_distance: type('number.integer'),
        total_duration: type({}),
        'unassign_not_optimal?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getRoutes: oc.route({ method: 'GET', path: '/routes/', tags: ['routes'] }).input(
    type({
      'account?': type('string'),
      'assignee?': type('string'),
      'code?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postRoutes: oc
    .route({ method: 'POST', path: '/routes/', tags: ['routes'], successStatus: 201 })
    .input(RouteSchema),
  getRoutesId: oc
    .route({ method: 'GET', path: '/routes/{id}/', tags: ['routes'] })
    .input(type({ id: type('string.uuid') })),
  putRoutesId: oc
    .route({ method: 'PUT', path: '/routes/{id}/', tags: ['routes'] })
    .input(
      type({
        id: type('string.uuid'),
        account: type('string.url'),
        'assignee?': type('string.url'),
        code: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string'),
        'end_location?': type(LocationSchema).or('null'),
        'end_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'start_location?': type(LocationSchema).or('null'),
        'start_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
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
    .input(type({ id: type('string.uuid') })),
  patchRoutesId: oc
    .route({ method: 'PATCH', path: '/routes/{id}/', tags: ['routes'] })
    .input(
      type({
        id: type('string.uuid'),
        'account?': type('string.url'),
        'assignee?': type('string.url'),
        'code?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string'),
        'end_location?': type(LocationSchema).or('null'),
        'end_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'start_location?': type(LocationSchema).or('null'),
        'start_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
      }),
    ),
  getScenesDashboard: oc
    .route({ method: 'GET', path: '/scenes/dashboard/', tags: ['scenes'] })
    .input(
      type({
        'account?': type('string.uuid'),
        'account__in?': type('string'),
        'address__apartment_number?': type('string'),
        'address__apartment_number__icontains?': type('string'),
        'address__apartment_number__in?': type('string'),
        'address__apartment_number__iregex?': type('string'),
        'address__apartment_number__istartswith?': type('string'),
        'address__apartment_number__search?': type('string'),
        'address__city?': type('string'),
        'address__city__icontains?': type('string'),
        'address__city__in?': type('string'),
        'address__city__iregex?': type('string'),
        'address__city__istartswith?': type('string'),
        'address__city__search?': type('string'),
        'address__country?': type('string'),
        'address__country__icontains?': type('string'),
        'address__country__in?': type('string'),
        'address__country__iregex?': type('string'),
        'address__country__istartswith?': type('string'),
        'address__country__search?': type('string'),
        'address__country_code?': type('string'),
        'address__country_code__icontains?': type('string'),
        'address__country_code__in?': type('string'),
        'address__country_code__iregex?': type('string'),
        'address__country_code__istartswith?': type('string'),
        'address__country_code__search?': type('string'),
        'address__formatted_address?': type('string'),
        'address__formatted_address__icontains?': type('string'),
        'address__formatted_address__in?': type('string'),
        'address__formatted_address__iregex?': type('string'),
        'address__formatted_address__istartswith?': type('string'),
        'address__formatted_address__search?': type('string'),
        'address__geocode_failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocode_failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocode_failed_at__gt?': type('string'),
        'address__geocode_failed_at__gt_or_isnull?': type('string'),
        'address__geocode_failed_at__gte?': type('string'),
        'address__geocode_failed_at__gte_or_isnull?': type('string'),
        'address__geocode_failed_at__lt?': type('string'),
        'address__geocode_failed_at__lt_or_isnull?': type('string'),
        'address__geocode_failed_at__lte?': type('string'),
        'address__geocode_failed_at__lte_or_isnull?': type('string'),
        'address__geocoded_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocoded_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocoded_at__gt?': type('string'),
        'address__geocoded_at__gt_or_isnull?': type('string'),
        'address__geocoded_at__gte?': type('string'),
        'address__geocoded_at__gte_or_isnull?': type('string'),
        'address__geocoded_at__lt?': type('string'),
        'address__geocoded_at__lt_or_isnull?': type('string'),
        'address__geocoded_at__lte?': type('string'),
        'address__geocoded_at__lte_or_isnull?': type('string'),
        'address__google_place_id?': type('string'),
        'address__google_place_id__icontains?': type('string'),
        'address__google_place_id__in?': type('string'),
        'address__google_place_id__iregex?': type('string'),
        'address__google_place_id__istartswith?': type('string'),
        'address__google_place_id__search?': type('string'),
        'address__house_number?': type('string'),
        'address__house_number__icontains?': type('string'),
        'address__house_number__in?': type('string'),
        'address__house_number__iregex?': type('string'),
        'address__house_number__istartswith?': type('string'),
        'address__house_number__search?': type('string'),
        'address__point_of_interest?': type('string'),
        'address__point_of_interest__icontains?': type('string'),
        'address__point_of_interest__in?': type('string'),
        'address__point_of_interest__iregex?': type('string'),
        'address__point_of_interest__istartswith?': type('string'),
        'address__point_of_interest__search?': type('string'),
        'address__postal_code?': type('string'),
        'address__postal_code__icontains?': type('string'),
        'address__postal_code__in?': type('string'),
        'address__postal_code__iregex?': type('string'),
        'address__postal_code__istartswith?': type('string'),
        'address__postal_code__search?': type('string'),
        'address__raw_address?': type('string'),
        'address__raw_address__icontains?': type('string'),
        'address__raw_address__in?': type('string'),
        'address__raw_address__iregex?': type('string'),
        'address__raw_address__istartswith?': type('string'),
        'address__raw_address__search?': type('string'),
        'address__state?': type('string'),
        'address__state__icontains?': type('string'),
        'address__state__in?': type('string'),
        'address__state__iregex?': type('string'),
        'address__state__istartswith?': type('string'),
        'address__state__search?': type('string'),
        'address__street?': type('string'),
        'address__street__icontains?': type('string'),
        'address__street__in?': type('string'),
        'address__street__iregex?': type('string'),
        'address__street__istartswith?': type('string'),
        'address__street__search?': type('string'),
        'address_data?': type('string'),
        'address_id?': type('string'),
        'address_id__in?': type('string'),
        'address_id__isnull?': type('string'),
        'assignee?': type('string.uuid'),
        'assignee__email?': type('string'),
        'assignee__email__icontains?': type('string'),
        'assignee__email__iregex?': type('string'),
        'assignee__email__isnull?': type('string'),
        'assignee__email__istartswith?': type('string'),
        'assignee__email__search?': type('string'),
        'assignee__first_name?': type('string'),
        'assignee__first_name__icontains?': type('string'),
        'assignee__first_name__iregex?': type('string'),
        'assignee__first_name__isnull?': type('string'),
        'assignee__first_name__istartswith?': type('string'),
        'assignee__first_name__search?': type('string'),
        'assignee__in?': type('string'),
        'assignee__last_name?': type('string'),
        'assignee__last_name__icontains?': type('string'),
        'assignee__last_name__iregex?': type('string'),
        'assignee__last_name__isnull?': type('string'),
        'assignee__last_name__istartswith?': type('string'),
        'assignee__last_name__search?': type('string'),
        'assignee__phone?': type('string'),
        'assignee__phone__icontains?': type('string'),
        'assignee__phone__iregex?': type('string'),
        'assignee__phone__isnull?': type('string'),
        'assignee__phone__istartswith?': type('string'),
        'assignee__phone__search?': type('string'),
        'assignee_id?': type('string'),
        'assignee_id__in?': type('string'),
        'assignee_id__isnull?': type('string'),
        'assignee_proximity?': type("'away' | 'near'"),
        'assignee_proximity__in?': type('string'),
        'barcodes__contained_by?': type('string'),
        'barcodes__contains?': type('string'),
        'barcodes__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'barcodes__overlap?': type('string'),
        'cancelled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cancelled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cancelled_at__gt?': type('string'),
        'cancelled_at__gt_or_isnull?': type('string'),
        'cancelled_at__gte?': type('string'),
        'cancelled_at__gte_or_isnull?': type('string'),
        'cancelled_at__lt?': type('string'),
        'cancelled_at__lt_or_isnull?': type('string'),
        'cancelled_at__lte?': type('string'),
        'cancelled_at__lte_or_isnull?': type('string'),
        'category?': type("'assignment' | 'pick_up' | 'drop_off' | 'warehouse'"),
        'category__in?': type('string'),
        'complete_after__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_after__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_after__gt?': type('string'),
        'complete_after__gt_or_isnull?': type('string'),
        'complete_after__gte?': type('string'),
        'complete_after__gte_or_isnull?': type('string'),
        'complete_after__lt?': type('string'),
        'complete_after__lt_or_isnull?': type('string'),
        'complete_after__lte?': type('string'),
        'complete_after__lte_or_isnull?': type('string'),
        'complete_before__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_before__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_before__gt?': type('string'),
        'complete_before__gt_or_isnull?': type('string'),
        'complete_before__gte?': type('string'),
        'complete_before__gte_or_isnull?': type('string'),
        'complete_before__lt?': type('string'),
        'complete_before__lt_or_isnull?': type('string'),
        'complete_before__lte?': type('string'),
        'complete_before__lte_or_isnull?': type('string'),
        'completed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__gt?': type('string'),
        'completed_at__gt_or_isnull?': type('string'),
        'completed_at__gte?': type('string'),
        'completed_at__gte_or_isnull?': type('string'),
        'completed_at__lt?': type('string'),
        'completed_at__lt_or_isnull?': type('string'),
        'completed_at__lte?': type('string'),
        'completed_at__lte_or_isnull?': type('string'),
        'contact__company__icontains?': type('string'),
        'contact__company__in?': type('string'),
        'contact__company__iregex?': type('string'),
        'contact__company__istartswith?': type('string'),
        'contact__company__search?': type('string'),
        'contact__email?': type('string'),
        'contact__email__icontains?': type('string'),
        'contact__email__in?': type('string'),
        'contact__email__iregex?': type('string'),
        'contact__email__istartswith?': type('string'),
        'contact__email__search?': type('string'),
        'contact__emails__contained_by?': type('string'),
        'contact__emails__contains?': type('string'),
        'contact__emails__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__emails__overlap?': type('string'),
        'contact__name?': type('string'),
        'contact__name__icontains?': type('string'),
        'contact__name__in?': type('string'),
        'contact__name__iregex?': type('string'),
        'contact__name__istartswith?': type('string'),
        'contact__name__search?': type('string'),
        'contact__notes?': type('string'),
        'contact__notes__icontains?': type('string'),
        'contact__notes__in?': type('string'),
        'contact__notes__iregex?': type('string'),
        'contact__notes__istartswith?': type('string'),
        'contact__notes__search?': type('string'),
        'contact__phone?': type('string'),
        'contact__phone__icontains?': type('string'),
        'contact__phone__in?': type('string'),
        'contact__phone__iregex?': type('string'),
        'contact__phone__istartswith?': type('string'),
        'contact__phone__search?': type('string'),
        'contact__phones__contained_by?': type('string'),
        'contact__phones__contains?': type('string'),
        'contact__phones__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__phones__overlap?': type('string'),
        'contact_data?': type('string'),
        'contact_id?': type('string'),
        'contact_id__in?': type('string'),
        'contact_id__isnull?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'created_by?': type('string'),
        'created_by__in?': type('string'),
        'created_by__isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string'),
        'description__icontains?': type('string'),
        'description__iregex?': type('string'),
        'description__istartswith?': type('string'),
        'description__search?': type('string'),
        'duration?': type('string'),
        'duration__gt?': type('string'),
        'duration__gte?': type('string'),
        'duration__lt?': type('string'),
        'duration__lte?': type('string'),
        'external_id?': type('string'),
        'external_id__icontains?': type('string'),
        'external_id__in?': type('string'),
        'external_id__iregex?': type('string'),
        'external_id__isnull?': type('string'),
        'external_id__istartswith?': type('string'),
        'external_id__search?': type('string'),
        'format?': type("'json' | 'xml'"),
        'id?': type('string'),
        'id__in?': type('string'),
        'is_optimal?': type('string'),
        'is_optimal__isnull?': type('string'),
        'metadata__accepted_distance?': type('string'),
        'metadata__accepted_distance__gt?': type('string'),
        'metadata__accepted_distance__gte?': type('string'),
        'metadata__accepted_distance__lt?': type('string'),
        'metadata__accepted_distance__lte?': type('string'),
        'metadata__accepted_duration?': type('string'),
        'metadata__accepted_duration__gt?': type('string'),
        'metadata__accepted_duration__gte?': type('string'),
        'metadata__accepted_duration__lt?': type('string'),
        'metadata__accepted_duration__lte?': type('string'),
        'metadata__active_distance?': type('string'),
        'metadata__active_distance__gt?': type('string'),
        'metadata__active_distance__gte?': type('string'),
        'metadata__active_distance__lt?': type('string'),
        'metadata__active_distance__lte?': type('string'),
        'metadata__active_duration?': type('string'),
        'metadata__active_duration__gt?': type('string'),
        'metadata__active_duration__gte?': type('string'),
        'metadata__active_duration__lt?': type('string'),
        'metadata__active_duration__lte?': type('string'),
        'metadata__assigned_distance?': type('string'),
        'metadata__assigned_distance__gt?': type('string'),
        'metadata__assigned_distance__gte?': type('string'),
        'metadata__assigned_distance__lt?': type('string'),
        'metadata__assigned_distance__lte?': type('string'),
        'metadata__assigned_duration?': type('string'),
        'metadata__assigned_duration__gt?': type('string'),
        'metadata__assigned_duration__gte?': type('string'),
        'metadata__assigned_duration__lt?': type('string'),
        'metadata__assigned_duration__lte?': type('string'),
        'metadata__cancelled_distance?': type('string'),
        'metadata__cancelled_distance__gt?': type('string'),
        'metadata__cancelled_distance__gte?': type('string'),
        'metadata__cancelled_distance__lt?': type('string'),
        'metadata__cancelled_distance__lte?': type('string'),
        'metadata__cancelled_duration?': type('string'),
        'metadata__cancelled_duration__gt?': type('string'),
        'metadata__cancelled_duration__gte?': type('string'),
        'metadata__cancelled_duration__lt?': type('string'),
        'metadata__cancelled_duration__lte?': type('string'),
        'metadata__completed_distance?': type('string'),
        'metadata__completed_distance__gt?': type('string'),
        'metadata__completed_distance__gte?': type('string'),
        'metadata__completed_distance__lt?': type('string'),
        'metadata__completed_distance__lte?': type('string'),
        'metadata__completed_duration?': type('string'),
        'metadata__completed_duration__gt?': type('string'),
        'metadata__completed_duration__gte?': type('string'),
        'metadata__completed_duration__lt?': type('string'),
        'metadata__completed_duration__lte?': type('string'),
        'metadata__documents_count?': type('string'),
        'metadata__documents_count__gt?': type('string'),
        'metadata__documents_count__gte?': type('string'),
        'metadata__documents_count__lt?': type('string'),
        'metadata__documents_count__lte?': type('string'),
        'metadata__events_count?': type('string'),
        'metadata__events_count__gt?': type('string'),
        'metadata__events_count__gte?': type('string'),
        'metadata__events_count__lt?': type('string'),
        'metadata__events_count__lte?': type('string'),
        'metadata__failed_distance?': type('string'),
        'metadata__failed_distance__gt?': type('string'),
        'metadata__failed_distance__gte?': type('string'),
        'metadata__failed_distance__lt?': type('string'),
        'metadata__failed_distance__lte?': type('string'),
        'metadata__failed_duration?': type('string'),
        'metadata__failed_duration__gt?': type('string'),
        'metadata__failed_duration__gte?': type('string'),
        'metadata__failed_duration__lt?': type('string'),
        'metadata__failed_duration__lte?': type('string'),
        'metadata__forms_completed_count?': type('string'),
        'metadata__forms_completed_count__gt?': type('string'),
        'metadata__forms_completed_count__gte?': type('string'),
        'metadata__forms_completed_count__lt?': type('string'),
        'metadata__forms_completed_count__lte?': type('string'),
        'metadata__forms_count?': type('string'),
        'metadata__forms_count__gt?': type('string'),
        'metadata__forms_count__gte?': type('string'),
        'metadata__forms_count__lt?': type('string'),
        'metadata__forms_count__lte?': type('string'),
        'metadata__last_accepted_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_accepted_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_accepted_at__gt?': type('string'),
        'metadata__last_accepted_at__gt_or_isnull?': type('string'),
        'metadata__last_accepted_at__gte?': type('string'),
        'metadata__last_accepted_at__gte_or_isnull?': type('string'),
        'metadata__last_accepted_at__lt?': type('string'),
        'metadata__last_accepted_at__lt_or_isnull?': type('string'),
        'metadata__last_accepted_at__lte?': type('string'),
        'metadata__last_accepted_at__lte_or_isnull?': type('string'),
        'metadata__last_active_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_active_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_active_at__gt?': type('string'),
        'metadata__last_active_at__gt_or_isnull?': type('string'),
        'metadata__last_active_at__gte?': type('string'),
        'metadata__last_active_at__gte_or_isnull?': type('string'),
        'metadata__last_active_at__lt?': type('string'),
        'metadata__last_active_at__lt_or_isnull?': type('string'),
        'metadata__last_active_at__lte?': type('string'),
        'metadata__last_active_at__lte_or_isnull?': type('string'),
        'metadata__last_assigned_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_assigned_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_assigned_at__gt?': type('string'),
        'metadata__last_assigned_at__gt_or_isnull?': type('string'),
        'metadata__last_assigned_at__gte?': type('string'),
        'metadata__last_assigned_at__gte_or_isnull?': type('string'),
        'metadata__last_assigned_at__lt?': type('string'),
        'metadata__last_assigned_at__lt_or_isnull?': type('string'),
        'metadata__last_assigned_at__lte?': type('string'),
        'metadata__last_assigned_at__lte_or_isnull?': type('string'),
        'metadata__last_cancelled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_cancelled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_cancelled_at__gt?': type('string'),
        'metadata__last_cancelled_at__gt_or_isnull?': type('string'),
        'metadata__last_cancelled_at__gte?': type('string'),
        'metadata__last_cancelled_at__gte_or_isnull?': type('string'),
        'metadata__last_cancelled_at__lt?': type('string'),
        'metadata__last_cancelled_at__lt_or_isnull?': type('string'),
        'metadata__last_cancelled_at__lte?': type('string'),
        'metadata__last_cancelled_at__lte_or_isnull?': type('string'),
        'metadata__last_completed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_completed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_completed_at__gt?': type('string'),
        'metadata__last_completed_at__gt_or_isnull?': type('string'),
        'metadata__last_completed_at__gte?': type('string'),
        'metadata__last_completed_at__gte_or_isnull?': type('string'),
        'metadata__last_completed_at__lt?': type('string'),
        'metadata__last_completed_at__lt_or_isnull?': type('string'),
        'metadata__last_completed_at__lte?': type('string'),
        'metadata__last_completed_at__lte_or_isnull?': type('string'),
        'metadata__last_failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_failed_at__gt?': type('string'),
        'metadata__last_failed_at__gt_or_isnull?': type('string'),
        'metadata__last_failed_at__gte?': type('string'),
        'metadata__last_failed_at__gte_or_isnull?': type('string'),
        'metadata__last_failed_at__lt?': type('string'),
        'metadata__last_failed_at__lt_or_isnull?': type('string'),
        'metadata__last_failed_at__lte?': type('string'),
        'metadata__last_failed_at__lte_or_isnull?': type('string'),
        'metadata__last_transit_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_transit_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_transit_at__gt?': type('string'),
        'metadata__last_transit_at__gt_or_isnull?': type('string'),
        'metadata__last_transit_at__gte?': type('string'),
        'metadata__last_transit_at__gte_or_isnull?': type('string'),
        'metadata__last_transit_at__lt?': type('string'),
        'metadata__last_transit_at__lt_or_isnull?': type('string'),
        'metadata__last_transit_at__lte?': type('string'),
        'metadata__last_transit_at__lte_or_isnull?': type('string'),
        'metadata__last_unassigned_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_unassigned_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_unassigned_at__gt?': type('string'),
        'metadata__last_unassigned_at__gt_or_isnull?': type('string'),
        'metadata__last_unassigned_at__gte?': type('string'),
        'metadata__last_unassigned_at__gte_or_isnull?': type('string'),
        'metadata__last_unassigned_at__lt?': type('string'),
        'metadata__last_unassigned_at__lt_or_isnull?': type('string'),
        'metadata__last_unassigned_at__lte?': type('string'),
        'metadata__last_unassigned_at__lte_or_isnull?': type('string'),
        'metadata__signatures_count?': type('string'),
        'metadata__signatures_count__gt?': type('string'),
        'metadata__signatures_count__gte?': type('string'),
        'metadata__signatures_count__lt?': type('string'),
        'metadata__signatures_count__lte?': type('string'),
        'metadata__task_event_notes_count?': type('string'),
        'metadata__task_event_notes_count__gt?': type('string'),
        'metadata__task_event_notes_count__gte?': type('string'),
        'metadata__task_event_notes_count__lt?': type('string'),
        'metadata__task_event_notes_count__lte?': type('string'),
        'metadata__transit_distance?': type('string'),
        'metadata__transit_distance__gt?': type('string'),
        'metadata__transit_distance__gte?': type('string'),
        'metadata__transit_distance__lt?': type('string'),
        'metadata__transit_distance__lte?': type('string'),
        'metadata__transit_duration?': type('string'),
        'metadata__transit_duration__gt?': type('string'),
        'metadata__transit_duration__gte?': type('string'),
        'metadata__transit_duration__lt?': type('string'),
        'metadata__transit_duration__lte?': type('string'),
        'metadata__unassigned_distance?': type('string'),
        'metadata__unassigned_distance__gt?': type('string'),
        'metadata__unassigned_distance__gte?': type('string'),
        'metadata__unassigned_distance__lt?': type('string'),
        'metadata__unassigned_distance__lte?': type('string'),
        'metadata__unassigned_duration?': type('string'),
        'metadata__unassigned_duration__gt?': type('string'),
        'metadata__unassigned_duration__gte?': type('string'),
        'metadata__unassigned_duration__lt?': type('string'),
        'metadata__unassigned_duration__lte?': type('string'),
        'metafields__namespace:key?': type('string'),
        'order?': type('string.uuid'),
        'order__auto_assign?': type('string'),
        'order__created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order__created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order__created_at__gt?': type('string'),
        'order__created_at__gt_or_isnull?': type('string'),
        'order__created_at__gte?': type('string'),
        'order__created_at__gte_or_isnull?': type('string'),
        'order__created_at__lt?': type('string'),
        'order__created_at__lt_or_isnull?': type('string'),
        'order__created_at__lte?': type('string'),
        'order__created_at__lte_or_isnull?': type('string'),
        'order__created_by?': type('string'),
        'order__created_by__in?': type('string'),
        'order__created_by__isnull?': type('string'),
        'order__external_id?': type('string'),
        'order__external_id__icontains?': type('string'),
        'order__external_id__in?': type('string'),
        'order__external_id__iregex?': type('string'),
        'order__external_id__isnull?': type('string'),
        'order__external_id__istartswith?': type('string'),
        'order__external_id__search?': type('string'),
        'order__in?': type('string'),
        'order__orderer?': type('string'),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'order__reference?': type('string'),
        'order__reference__icontains?': type('string'),
        'order__reference__in?': type('string'),
        'order__reference__iregex?': type('string'),
        'order__reference__istartswith?': type('string'),
        'order__reference__search?': type('string'),
        'order_id?': type('string'),
        'order_id__in?': type('string'),
        'order_id__isnull?': type('string'),
        'orderer?': type('string.uuid'),
        'orderer__id?': type('string'),
        'orderer__id__in?': type('string'),
        'orderer__id__isnull?': type('string'),
        'orderer__in?': type('string'),
        'orderer__name?': type('string'),
        'orderer__name__icontains?': type('string'),
        'orderer_id?': type('string'),
        'orderer_id__in?': type('string'),
        'orderer_id__isnull?': type('string'),
        'ordering?': type('string'),
        'owner_id?': type('string'),
        'owner_id__in?': type('string'),
        'owner_id__isnull?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'position__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'position__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'position__gt?': type('string'),
        'position__gt_or_isnull?': type('string'),
        'position__gte?': type('string'),
        'position__gte_or_isnull?': type('string'),
        'position__lt?': type('string'),
        'position__lt_or_isnull?': type('string'),
        'position__lte?': type('string'),
        'position__lte_or_isnull?': type('string'),
        'previous_assignees__contained_by?': type('string'),
        'previous_assignees__contains?': type('string'),
        'previous_assignees__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'previous_assignees__overlap?': type('string'),
        'priority?': type('string'),
        'priority__gt?': type('string'),
        'priority__gte?': type('string'),
        'priority__in?': type('string'),
        'priority__lt?': type('string'),
        'priority__lte?': type('string'),
        'receiver?': type('string.uuid'),
        'receiver__in?': type('string'),
        'receiver_id?': type('string'),
        'receiver_id__in?': type('string'),
        'receiver_id__isnull?': type('string'),
        'reference?': type('string'),
        'reference__icontains?': type('string'),
        'reference__in?': type('string'),
        'reference__iregex?': type('string'),
        'reference__istartswith?': type('string'),
        'reference__search?': type('string'),
        'route?': type('string.uuid'),
        'route__in?': type('string'),
        'route_id?': type('string'),
        'route_id__in?': type('string'),
        'route_id__isnull?': type('string'),
        'scheduled_time__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_time__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_time__gt?': type('string'),
        'scheduled_time__gt_or_isnull?': type('string'),
        'scheduled_time__gte?': type('string'),
        'scheduled_time__gte_or_isnull?': type('string'),
        'scheduled_time__lt?': type('string'),
        'scheduled_time__lt_or_isnull?': type('string'),
        'scheduled_time__lte?': type('string'),
        'scheduled_time__lte_or_isnull?': type('string'),
        'search?': type('string'),
        'size__contained_by?': type('string'),
        'size__contains?': type('string'),
        'size__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'size__overlap?': type('string'),
        'state?': type(
          "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
        ),
        'state__in?': type('string'),
        'state__in_or_isnull?': type('string'),
        'state__not_in?': type('string'),
        'state__not_in_or_isnull?': type('string'),
        'task_import?': type('string.uuid'),
        'task_import__in?': type('string'),
        'unassignee_id?': type('string'),
        'unassignee_id__in?': type('string'),
        'unassignee_id__isnull?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'updated_at_delay_latest?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getScenesOrderList: oc
    .route({ method: 'GET', path: '/scenes/order_list/', tags: ['scenes'] })
    .input(
      type({
        'account?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'external_id?': type('string'),
        'id?': type('string'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'reference?': type('string'),
        'search?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
      }),
    ),
  getScenesRecurrenceList: oc
    .route({ method: 'GET', path: '/scenes/recurrence_list/', tags: ['scenes'] })
    .input(
      type({
        'account?': type('string.uuid'),
        'account__in?': type('string'),
        'assign_worker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'assignee?': type('string.uuid'),
        'assignee__in?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'created_by?': type('string.uuid'),
        'created_by__in?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_active?': type('string'),
        'last_errored_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'last_errored_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'last_errored_at__gt?': type('string'),
        'last_errored_at__gt_or_isnull?': type('string'),
        'last_errored_at__gte?': type('string'),
        'last_errored_at__gte_or_isnull?': type('string'),
        'last_errored_at__lt?': type('string'),
        'last_errored_at__lt_or_isnull?': type('string'),
        'last_errored_at__lte?': type('string'),
        'last_errored_at__lte_or_isnull?': type('string'),
        'last_recurred_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'last_recurred_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'last_recurred_at__gt?': type('string'),
        'last_recurred_at__gt_or_isnull?': type('string'),
        'last_recurred_at__gte?': type('string'),
        'last_recurred_at__gte_or_isnull?': type('string'),
        'last_recurred_at__lt?': type('string'),
        'last_recurred_at__lt_or_isnull?': type('string'),
        'last_recurred_at__lte?': type('string'),
        'last_recurred_at__lte_or_isnull?': type('string'),
        'last_scheduled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'last_scheduled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'last_scheduled_at__gt?': type('string'),
        'last_scheduled_at__gt_or_isnull?': type('string'),
        'last_scheduled_at__gte?': type('string'),
        'last_scheduled_at__gte_or_isnull?': type('string'),
        'last_scheduled_at__lt?': type('string'),
        'last_scheduled_at__lt_or_isnull?': type('string'),
        'last_scheduled_at__lte?': type('string'),
        'last_scheduled_at__lte_or_isnull?': type('string'),
        'next_scheduled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_scheduled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_scheduled_at__gt?': type('string'),
        'next_scheduled_at__gt_or_isnull?': type('string'),
        'next_scheduled_at__gte?': type('string'),
        'next_scheduled_at__gte_or_isnull?': type('string'),
        'next_scheduled_at__lt?': type('string'),
        'next_scheduled_at__lt_or_isnull?': type('string'),
        'next_scheduled_at__lte?': type('string'),
        'next_scheduled_at__lte_or_isnull?': type('string'),
        'order?': type('string.uuid'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': type('string'),
        'tasks_data__address__formatted_address__exact?': type('string'),
        'tasks_data__address__formatted_address__icontains?': type('string'),
        'tasks_data__address__formatted_address__in?': type('string'),
        'tasks_data__category__exact?': type('string'),
        'tasks_data__category__in?': type('string'),
        'tasks_data__contact__company__exact?': type('string'),
        'tasks_data__contact__company__icontains?': type('string'),
        'tasks_data__contact__company__in?': type('string'),
        'tasks_data__contact__emails__contains?': type('string'),
        'tasks_data__contact__emails__isnull?': type('string'),
        'tasks_data__contact__name__exact?': type('string'),
        'tasks_data__contact__name__icontains?': type('string'),
        'tasks_data__contact__name__in?': type('string'),
        'tasks_data__contact__notes__exact?': type('string'),
        'tasks_data__contact__notes__icontains?': type('string'),
        'tasks_data__contact__phones__contains?': type('string'),
        'tasks_data__contact__phones__isnull?': type('string'),
        'tasks_data__description__icontains?': type('string'),
        'tasks_data__state__exact?': type('string'),
        'tasks_data__state__in?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
      }),
    ),
  getScenesTaskList: oc
    .route({ method: 'GET', path: '/scenes/task_list/', tags: ['scenes'] })
    .input(
      type({
        'account?': type('string.uuid'),
        'account__in?': type('string'),
        'address__apartment_number?': type('string'),
        'address__apartment_number__icontains?': type('string'),
        'address__apartment_number__in?': type('string'),
        'address__apartment_number__iregex?': type('string'),
        'address__apartment_number__istartswith?': type('string'),
        'address__apartment_number__search?': type('string'),
        'address__city?': type('string'),
        'address__city__icontains?': type('string'),
        'address__city__in?': type('string'),
        'address__city__iregex?': type('string'),
        'address__city__istartswith?': type('string'),
        'address__city__search?': type('string'),
        'address__country?': type('string'),
        'address__country__icontains?': type('string'),
        'address__country__in?': type('string'),
        'address__country__iregex?': type('string'),
        'address__country__istartswith?': type('string'),
        'address__country__search?': type('string'),
        'address__country_code?': type('string'),
        'address__country_code__icontains?': type('string'),
        'address__country_code__in?': type('string'),
        'address__country_code__iregex?': type('string'),
        'address__country_code__istartswith?': type('string'),
        'address__country_code__search?': type('string'),
        'address__formatted_address?': type('string'),
        'address__formatted_address__icontains?': type('string'),
        'address__formatted_address__in?': type('string'),
        'address__formatted_address__iregex?': type('string'),
        'address__formatted_address__istartswith?': type('string'),
        'address__formatted_address__search?': type('string'),
        'address__geocode_failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocode_failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocode_failed_at__gt?': type('string'),
        'address__geocode_failed_at__gt_or_isnull?': type('string'),
        'address__geocode_failed_at__gte?': type('string'),
        'address__geocode_failed_at__gte_or_isnull?': type('string'),
        'address__geocode_failed_at__lt?': type('string'),
        'address__geocode_failed_at__lt_or_isnull?': type('string'),
        'address__geocode_failed_at__lte?': type('string'),
        'address__geocode_failed_at__lte_or_isnull?': type('string'),
        'address__geocoded_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocoded_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocoded_at__gt?': type('string'),
        'address__geocoded_at__gt_or_isnull?': type('string'),
        'address__geocoded_at__gte?': type('string'),
        'address__geocoded_at__gte_or_isnull?': type('string'),
        'address__geocoded_at__lt?': type('string'),
        'address__geocoded_at__lt_or_isnull?': type('string'),
        'address__geocoded_at__lte?': type('string'),
        'address__geocoded_at__lte_or_isnull?': type('string'),
        'address__google_place_id?': type('string'),
        'address__google_place_id__icontains?': type('string'),
        'address__google_place_id__in?': type('string'),
        'address__google_place_id__iregex?': type('string'),
        'address__google_place_id__istartswith?': type('string'),
        'address__google_place_id__search?': type('string'),
        'address__house_number?': type('string'),
        'address__house_number__icontains?': type('string'),
        'address__house_number__in?': type('string'),
        'address__house_number__iregex?': type('string'),
        'address__house_number__istartswith?': type('string'),
        'address__house_number__search?': type('string'),
        'address__point_of_interest?': type('string'),
        'address__point_of_interest__icontains?': type('string'),
        'address__point_of_interest__in?': type('string'),
        'address__point_of_interest__iregex?': type('string'),
        'address__point_of_interest__istartswith?': type('string'),
        'address__point_of_interest__search?': type('string'),
        'address__postal_code?': type('string'),
        'address__postal_code__icontains?': type('string'),
        'address__postal_code__in?': type('string'),
        'address__postal_code__iregex?': type('string'),
        'address__postal_code__istartswith?': type('string'),
        'address__postal_code__search?': type('string'),
        'address__raw_address?': type('string'),
        'address__raw_address__icontains?': type('string'),
        'address__raw_address__in?': type('string'),
        'address__raw_address__iregex?': type('string'),
        'address__raw_address__istartswith?': type('string'),
        'address__raw_address__search?': type('string'),
        'address__state?': type('string'),
        'address__state__icontains?': type('string'),
        'address__state__in?': type('string'),
        'address__state__iregex?': type('string'),
        'address__state__istartswith?': type('string'),
        'address__state__search?': type('string'),
        'address__street?': type('string'),
        'address__street__icontains?': type('string'),
        'address__street__in?': type('string'),
        'address__street__iregex?': type('string'),
        'address__street__istartswith?': type('string'),
        'address__street__search?': type('string'),
        'address_data?': type('string'),
        'address_id?': type('string'),
        'address_id__in?': type('string'),
        'address_id__isnull?': type('string'),
        'assignee?': type('string.uuid'),
        'assignee__email?': type('string'),
        'assignee__email__icontains?': type('string'),
        'assignee__email__iregex?': type('string'),
        'assignee__email__isnull?': type('string'),
        'assignee__email__istartswith?': type('string'),
        'assignee__email__search?': type('string'),
        'assignee__first_name?': type('string'),
        'assignee__first_name__icontains?': type('string'),
        'assignee__first_name__iregex?': type('string'),
        'assignee__first_name__isnull?': type('string'),
        'assignee__first_name__istartswith?': type('string'),
        'assignee__first_name__search?': type('string'),
        'assignee__in?': type('string'),
        'assignee__last_name?': type('string'),
        'assignee__last_name__icontains?': type('string'),
        'assignee__last_name__iregex?': type('string'),
        'assignee__last_name__isnull?': type('string'),
        'assignee__last_name__istartswith?': type('string'),
        'assignee__last_name__search?': type('string'),
        'assignee__phone?': type('string'),
        'assignee__phone__icontains?': type('string'),
        'assignee__phone__iregex?': type('string'),
        'assignee__phone__isnull?': type('string'),
        'assignee__phone__istartswith?': type('string'),
        'assignee__phone__search?': type('string'),
        'assignee_id?': type('string'),
        'assignee_id__in?': type('string'),
        'assignee_id__isnull?': type('string'),
        'assignee_proximity?': type("'away' | 'near'"),
        'assignee_proximity__in?': type('string'),
        'barcodes__contained_by?': type('string'),
        'barcodes__contains?': type('string'),
        'barcodes__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'barcodes__overlap?': type('string'),
        'cancelled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cancelled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cancelled_at__gt?': type('string'),
        'cancelled_at__gt_or_isnull?': type('string'),
        'cancelled_at__gte?': type('string'),
        'cancelled_at__gte_or_isnull?': type('string'),
        'cancelled_at__lt?': type('string'),
        'cancelled_at__lt_or_isnull?': type('string'),
        'cancelled_at__lte?': type('string'),
        'cancelled_at__lte_or_isnull?': type('string'),
        'category?': type("'assignment' | 'pick_up' | 'drop_off' | 'warehouse'"),
        'category__in?': type('string'),
        'complete_after__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_after__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_after__gt?': type('string'),
        'complete_after__gt_or_isnull?': type('string'),
        'complete_after__gte?': type('string'),
        'complete_after__gte_or_isnull?': type('string'),
        'complete_after__lt?': type('string'),
        'complete_after__lt_or_isnull?': type('string'),
        'complete_after__lte?': type('string'),
        'complete_after__lte_or_isnull?': type('string'),
        'complete_before__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_before__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_before__gt?': type('string'),
        'complete_before__gt_or_isnull?': type('string'),
        'complete_before__gte?': type('string'),
        'complete_before__gte_or_isnull?': type('string'),
        'complete_before__lt?': type('string'),
        'complete_before__lt_or_isnull?': type('string'),
        'complete_before__lte?': type('string'),
        'complete_before__lte_or_isnull?': type('string'),
        'completed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__gt?': type('string'),
        'completed_at__gt_or_isnull?': type('string'),
        'completed_at__gte?': type('string'),
        'completed_at__gte_or_isnull?': type('string'),
        'completed_at__lt?': type('string'),
        'completed_at__lt_or_isnull?': type('string'),
        'completed_at__lte?': type('string'),
        'completed_at__lte_or_isnull?': type('string'),
        'contact__company__icontains?': type('string'),
        'contact__company__in?': type('string'),
        'contact__company__iregex?': type('string'),
        'contact__company__istartswith?': type('string'),
        'contact__company__search?': type('string'),
        'contact__email?': type('string'),
        'contact__email__icontains?': type('string'),
        'contact__email__in?': type('string'),
        'contact__email__iregex?': type('string'),
        'contact__email__istartswith?': type('string'),
        'contact__email__search?': type('string'),
        'contact__emails__contained_by?': type('string'),
        'contact__emails__contains?': type('string'),
        'contact__emails__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__emails__overlap?': type('string'),
        'contact__name?': type('string'),
        'contact__name__icontains?': type('string'),
        'contact__name__in?': type('string'),
        'contact__name__iregex?': type('string'),
        'contact__name__istartswith?': type('string'),
        'contact__name__search?': type('string'),
        'contact__notes?': type('string'),
        'contact__notes__icontains?': type('string'),
        'contact__notes__in?': type('string'),
        'contact__notes__iregex?': type('string'),
        'contact__notes__istartswith?': type('string'),
        'contact__notes__search?': type('string'),
        'contact__phone?': type('string'),
        'contact__phone__icontains?': type('string'),
        'contact__phone__in?': type('string'),
        'contact__phone__iregex?': type('string'),
        'contact__phone__istartswith?': type('string'),
        'contact__phone__search?': type('string'),
        'contact__phones__contained_by?': type('string'),
        'contact__phones__contains?': type('string'),
        'contact__phones__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__phones__overlap?': type('string'),
        'contact_data?': type('string'),
        'contact_id?': type('string'),
        'contact_id__in?': type('string'),
        'contact_id__isnull?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'created_by?': type('string'),
        'created_by__in?': type('string'),
        'created_by__isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'description?': type('string'),
        'description__icontains?': type('string'),
        'description__iregex?': type('string'),
        'description__istartswith?': type('string'),
        'description__search?': type('string'),
        'duration?': type('string'),
        'duration__gt?': type('string'),
        'duration__gte?': type('string'),
        'duration__lt?': type('string'),
        'duration__lte?': type('string'),
        'external_id?': type('string'),
        'external_id__icontains?': type('string'),
        'external_id__in?': type('string'),
        'external_id__iregex?': type('string'),
        'external_id__isnull?': type('string'),
        'external_id__istartswith?': type('string'),
        'external_id__search?': type('string'),
        'format?': type("'json' | 'xml'"),
        'id?': type('string'),
        'id__in?': type('string'),
        'is_optimal?': type('string'),
        'is_optimal__isnull?': type('string'),
        'metadata__accepted_distance?': type('string'),
        'metadata__accepted_distance__gt?': type('string'),
        'metadata__accepted_distance__gte?': type('string'),
        'metadata__accepted_distance__lt?': type('string'),
        'metadata__accepted_distance__lte?': type('string'),
        'metadata__accepted_duration?': type('string'),
        'metadata__accepted_duration__gt?': type('string'),
        'metadata__accepted_duration__gte?': type('string'),
        'metadata__accepted_duration__lt?': type('string'),
        'metadata__accepted_duration__lte?': type('string'),
        'metadata__active_distance?': type('string'),
        'metadata__active_distance__gt?': type('string'),
        'metadata__active_distance__gte?': type('string'),
        'metadata__active_distance__lt?': type('string'),
        'metadata__active_distance__lte?': type('string'),
        'metadata__active_duration?': type('string'),
        'metadata__active_duration__gt?': type('string'),
        'metadata__active_duration__gte?': type('string'),
        'metadata__active_duration__lt?': type('string'),
        'metadata__active_duration__lte?': type('string'),
        'metadata__assigned_distance?': type('string'),
        'metadata__assigned_distance__gt?': type('string'),
        'metadata__assigned_distance__gte?': type('string'),
        'metadata__assigned_distance__lt?': type('string'),
        'metadata__assigned_distance__lte?': type('string'),
        'metadata__assigned_duration?': type('string'),
        'metadata__assigned_duration__gt?': type('string'),
        'metadata__assigned_duration__gte?': type('string'),
        'metadata__assigned_duration__lt?': type('string'),
        'metadata__assigned_duration__lte?': type('string'),
        'metadata__cancelled_distance?': type('string'),
        'metadata__cancelled_distance__gt?': type('string'),
        'metadata__cancelled_distance__gte?': type('string'),
        'metadata__cancelled_distance__lt?': type('string'),
        'metadata__cancelled_distance__lte?': type('string'),
        'metadata__cancelled_duration?': type('string'),
        'metadata__cancelled_duration__gt?': type('string'),
        'metadata__cancelled_duration__gte?': type('string'),
        'metadata__cancelled_duration__lt?': type('string'),
        'metadata__cancelled_duration__lte?': type('string'),
        'metadata__completed_distance?': type('string'),
        'metadata__completed_distance__gt?': type('string'),
        'metadata__completed_distance__gte?': type('string'),
        'metadata__completed_distance__lt?': type('string'),
        'metadata__completed_distance__lte?': type('string'),
        'metadata__completed_duration?': type('string'),
        'metadata__completed_duration__gt?': type('string'),
        'metadata__completed_duration__gte?': type('string'),
        'metadata__completed_duration__lt?': type('string'),
        'metadata__completed_duration__lte?': type('string'),
        'metadata__documents_count?': type('string'),
        'metadata__documents_count__gt?': type('string'),
        'metadata__documents_count__gte?': type('string'),
        'metadata__documents_count__lt?': type('string'),
        'metadata__documents_count__lte?': type('string'),
        'metadata__events_count?': type('string'),
        'metadata__events_count__gt?': type('string'),
        'metadata__events_count__gte?': type('string'),
        'metadata__events_count__lt?': type('string'),
        'metadata__events_count__lte?': type('string'),
        'metadata__failed_distance?': type('string'),
        'metadata__failed_distance__gt?': type('string'),
        'metadata__failed_distance__gte?': type('string'),
        'metadata__failed_distance__lt?': type('string'),
        'metadata__failed_distance__lte?': type('string'),
        'metadata__failed_duration?': type('string'),
        'metadata__failed_duration__gt?': type('string'),
        'metadata__failed_duration__gte?': type('string'),
        'metadata__failed_duration__lt?': type('string'),
        'metadata__failed_duration__lte?': type('string'),
        'metadata__forms_completed_count?': type('string'),
        'metadata__forms_completed_count__gt?': type('string'),
        'metadata__forms_completed_count__gte?': type('string'),
        'metadata__forms_completed_count__lt?': type('string'),
        'metadata__forms_completed_count__lte?': type('string'),
        'metadata__forms_count?': type('string'),
        'metadata__forms_count__gt?': type('string'),
        'metadata__forms_count__gte?': type('string'),
        'metadata__forms_count__lt?': type('string'),
        'metadata__forms_count__lte?': type('string'),
        'metadata__last_accepted_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_accepted_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_accepted_at__gt?': type('string'),
        'metadata__last_accepted_at__gt_or_isnull?': type('string'),
        'metadata__last_accepted_at__gte?': type('string'),
        'metadata__last_accepted_at__gte_or_isnull?': type('string'),
        'metadata__last_accepted_at__lt?': type('string'),
        'metadata__last_accepted_at__lt_or_isnull?': type('string'),
        'metadata__last_accepted_at__lte?': type('string'),
        'metadata__last_accepted_at__lte_or_isnull?': type('string'),
        'metadata__last_active_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_active_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_active_at__gt?': type('string'),
        'metadata__last_active_at__gt_or_isnull?': type('string'),
        'metadata__last_active_at__gte?': type('string'),
        'metadata__last_active_at__gte_or_isnull?': type('string'),
        'metadata__last_active_at__lt?': type('string'),
        'metadata__last_active_at__lt_or_isnull?': type('string'),
        'metadata__last_active_at__lte?': type('string'),
        'metadata__last_active_at__lte_or_isnull?': type('string'),
        'metadata__last_assigned_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_assigned_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_assigned_at__gt?': type('string'),
        'metadata__last_assigned_at__gt_or_isnull?': type('string'),
        'metadata__last_assigned_at__gte?': type('string'),
        'metadata__last_assigned_at__gte_or_isnull?': type('string'),
        'metadata__last_assigned_at__lt?': type('string'),
        'metadata__last_assigned_at__lt_or_isnull?': type('string'),
        'metadata__last_assigned_at__lte?': type('string'),
        'metadata__last_assigned_at__lte_or_isnull?': type('string'),
        'metadata__last_cancelled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_cancelled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_cancelled_at__gt?': type('string'),
        'metadata__last_cancelled_at__gt_or_isnull?': type('string'),
        'metadata__last_cancelled_at__gte?': type('string'),
        'metadata__last_cancelled_at__gte_or_isnull?': type('string'),
        'metadata__last_cancelled_at__lt?': type('string'),
        'metadata__last_cancelled_at__lt_or_isnull?': type('string'),
        'metadata__last_cancelled_at__lte?': type('string'),
        'metadata__last_cancelled_at__lte_or_isnull?': type('string'),
        'metadata__last_completed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_completed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_completed_at__gt?': type('string'),
        'metadata__last_completed_at__gt_or_isnull?': type('string'),
        'metadata__last_completed_at__gte?': type('string'),
        'metadata__last_completed_at__gte_or_isnull?': type('string'),
        'metadata__last_completed_at__lt?': type('string'),
        'metadata__last_completed_at__lt_or_isnull?': type('string'),
        'metadata__last_completed_at__lte?': type('string'),
        'metadata__last_completed_at__lte_or_isnull?': type('string'),
        'metadata__last_failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_failed_at__gt?': type('string'),
        'metadata__last_failed_at__gt_or_isnull?': type('string'),
        'metadata__last_failed_at__gte?': type('string'),
        'metadata__last_failed_at__gte_or_isnull?': type('string'),
        'metadata__last_failed_at__lt?': type('string'),
        'metadata__last_failed_at__lt_or_isnull?': type('string'),
        'metadata__last_failed_at__lte?': type('string'),
        'metadata__last_failed_at__lte_or_isnull?': type('string'),
        'metadata__last_transit_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_transit_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_transit_at__gt?': type('string'),
        'metadata__last_transit_at__gt_or_isnull?': type('string'),
        'metadata__last_transit_at__gte?': type('string'),
        'metadata__last_transit_at__gte_or_isnull?': type('string'),
        'metadata__last_transit_at__lt?': type('string'),
        'metadata__last_transit_at__lt_or_isnull?': type('string'),
        'metadata__last_transit_at__lte?': type('string'),
        'metadata__last_transit_at__lte_or_isnull?': type('string'),
        'metadata__last_unassigned_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_unassigned_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_unassigned_at__gt?': type('string'),
        'metadata__last_unassigned_at__gt_or_isnull?': type('string'),
        'metadata__last_unassigned_at__gte?': type('string'),
        'metadata__last_unassigned_at__gte_or_isnull?': type('string'),
        'metadata__last_unassigned_at__lt?': type('string'),
        'metadata__last_unassigned_at__lt_or_isnull?': type('string'),
        'metadata__last_unassigned_at__lte?': type('string'),
        'metadata__last_unassigned_at__lte_or_isnull?': type('string'),
        'metadata__signatures_count?': type('string'),
        'metadata__signatures_count__gt?': type('string'),
        'metadata__signatures_count__gte?': type('string'),
        'metadata__signatures_count__lt?': type('string'),
        'metadata__signatures_count__lte?': type('string'),
        'metadata__task_event_notes_count?': type('string'),
        'metadata__task_event_notes_count__gt?': type('string'),
        'metadata__task_event_notes_count__gte?': type('string'),
        'metadata__task_event_notes_count__lt?': type('string'),
        'metadata__task_event_notes_count__lte?': type('string'),
        'metadata__transit_distance?': type('string'),
        'metadata__transit_distance__gt?': type('string'),
        'metadata__transit_distance__gte?': type('string'),
        'metadata__transit_distance__lt?': type('string'),
        'metadata__transit_distance__lte?': type('string'),
        'metadata__transit_duration?': type('string'),
        'metadata__transit_duration__gt?': type('string'),
        'metadata__transit_duration__gte?': type('string'),
        'metadata__transit_duration__lt?': type('string'),
        'metadata__transit_duration__lte?': type('string'),
        'metadata__unassigned_distance?': type('string'),
        'metadata__unassigned_distance__gt?': type('string'),
        'metadata__unassigned_distance__gte?': type('string'),
        'metadata__unassigned_distance__lt?': type('string'),
        'metadata__unassigned_distance__lte?': type('string'),
        'metadata__unassigned_duration?': type('string'),
        'metadata__unassigned_duration__gt?': type('string'),
        'metadata__unassigned_duration__gte?': type('string'),
        'metadata__unassigned_duration__lt?': type('string'),
        'metadata__unassigned_duration__lte?': type('string'),
        'metafields__namespace:key?': type('string'),
        'order?': type('string.uuid'),
        'order__auto_assign?': type('string'),
        'order__created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order__created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order__created_at__gt?': type('string'),
        'order__created_at__gt_or_isnull?': type('string'),
        'order__created_at__gte?': type('string'),
        'order__created_at__gte_or_isnull?': type('string'),
        'order__created_at__lt?': type('string'),
        'order__created_at__lt_or_isnull?': type('string'),
        'order__created_at__lte?': type('string'),
        'order__created_at__lte_or_isnull?': type('string'),
        'order__created_by?': type('string'),
        'order__created_by__in?': type('string'),
        'order__created_by__isnull?': type('string'),
        'order__external_id?': type('string'),
        'order__external_id__icontains?': type('string'),
        'order__external_id__in?': type('string'),
        'order__external_id__iregex?': type('string'),
        'order__external_id__isnull?': type('string'),
        'order__external_id__istartswith?': type('string'),
        'order__external_id__search?': type('string'),
        'order__in?': type('string'),
        'order__orderer?': type('string'),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'order__reference?': type('string'),
        'order__reference__icontains?': type('string'),
        'order__reference__in?': type('string'),
        'order__reference__iregex?': type('string'),
        'order__reference__istartswith?': type('string'),
        'order__reference__search?': type('string'),
        'order_id?': type('string'),
        'order_id__in?': type('string'),
        'order_id__isnull?': type('string'),
        'orderer?': type('string.uuid'),
        'orderer__id?': type('string'),
        'orderer__id__in?': type('string'),
        'orderer__id__isnull?': type('string'),
        'orderer__in?': type('string'),
        'orderer__name?': type('string'),
        'orderer__name__icontains?': type('string'),
        'orderer_id?': type('string'),
        'orderer_id__in?': type('string'),
        'orderer_id__isnull?': type('string'),
        'ordering?': type('string'),
        'owner_id?': type('string'),
        'owner_id__in?': type('string'),
        'owner_id__isnull?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'position__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'position__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'position__gt?': type('string'),
        'position__gt_or_isnull?': type('string'),
        'position__gte?': type('string'),
        'position__gte_or_isnull?': type('string'),
        'position__lt?': type('string'),
        'position__lt_or_isnull?': type('string'),
        'position__lte?': type('string'),
        'position__lte_or_isnull?': type('string'),
        'previous_assignees__contained_by?': type('string'),
        'previous_assignees__contains?': type('string'),
        'previous_assignees__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'previous_assignees__overlap?': type('string'),
        'priority?': type('string'),
        'priority__gt?': type('string'),
        'priority__gte?': type('string'),
        'priority__in?': type('string'),
        'priority__lt?': type('string'),
        'priority__lte?': type('string'),
        'receiver?': type('string.uuid'),
        'receiver__in?': type('string'),
        'receiver_id?': type('string'),
        'receiver_id__in?': type('string'),
        'receiver_id__isnull?': type('string'),
        'reference?': type('string'),
        'reference__icontains?': type('string'),
        'reference__in?': type('string'),
        'reference__iregex?': type('string'),
        'reference__istartswith?': type('string'),
        'reference__search?': type('string'),
        'route?': type('string.uuid'),
        'route__in?': type('string'),
        'route_id?': type('string'),
        'route_id__in?': type('string'),
        'route_id__isnull?': type('string'),
        'scheduled_time__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_time__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_time__gt?': type('string'),
        'scheduled_time__gt_or_isnull?': type('string'),
        'scheduled_time__gte?': type('string'),
        'scheduled_time__gte_or_isnull?': type('string'),
        'scheduled_time__lt?': type('string'),
        'scheduled_time__lt_or_isnull?': type('string'),
        'scheduled_time__lte?': type('string'),
        'scheduled_time__lte_or_isnull?': type('string'),
        'search?': type('string'),
        'size__contained_by?': type('string'),
        'size__contains?': type('string'),
        'size__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'size__overlap?': type('string'),
        'state?': type(
          "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
        ),
        'state__in?': type('string'),
        'state__in_or_isnull?': type('string'),
        'state__not_in?': type('string'),
        'state__not_in_or_isnull?': type('string'),
        'task_import?': type('string.uuid'),
        'task_import__in?': type('string'),
        'unassignee_id?': type('string'),
        'unassignee_id__in?': type('string'),
        'unassignee_id__isnull?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'updated_at_delay_latest?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getSignatures: oc.route({ method: 'GET', path: '/signatures/', tags: ['signatures'] }).input(
    type({
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'created_by?': type('string.uuid'),
      'created_by__in?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filename?': type('string'),
      'filename__icontains?': type('string'),
      'filename__iexact?': type('string'),
      'filename__iregex?': type('string'),
      'filename__istartswith?': type('string'),
      'filename__search?': type('string'),
      'format?': type("'json' | 'xlsx'"),
      'mimetype?': type('string'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'source?': type("'web' | 'mobile' | 'integration'"),
      'task?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postSignatures: oc
    .route({ method: 'POST', path: '/signatures/', tags: ['signatures'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: type('string.url'),
        'documents?': type('string.url[]'),
        file: type('string.url'),
        file_name: type('string'),
        file_upload: type('string.url'),
        id: type('string.uuid'),
        'location?': type(LocationSchema).or('null'),
        mimetype: type('string'),
        signer: NestedContactSchema,
        'source?': type(type(type(SourceEnumSchema).or(BlankEnumSchema)).or(NullEnumSchema)).or(
          'null',
        ),
        task: type('string.url'),
        thumbnail: type('string.url'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        signatures: type('string.url[]'),
      }),
    ),
  getSignaturesId: oc
    .route({ method: 'GET', path: '/signatures/{id}/', tags: ['signatures'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  deleteSignaturesId: oc
    .route({
      method: 'DELETE',
      path: '/signatures/{id}/',
      tags: ['signatures'],
      successStatus: 204,
      successDescription: 'No response body',
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getSms: oc.route({ method: 'GET', path: '/sms/', tags: ['sms'] }).input(
    type({
      'account?': type('string'),
      'alphanumeric_sender_id?': type('string'),
      'alphanumeric_sender_id__icontains?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__gt?': type('string'),
      'failed_at__gt_or_isnull?': type('string'),
      'failed_at__gte?': type('string'),
      'failed_at__gte_or_isnull?': type('string'),
      'failed_at__lt?': type('string'),
      'failed_at__lt_or_isnull?': type('string'),
      'failed_at__lte?': type('string'),
      'failed_at__lte_or_isnull?': type('string'),
      'format?': type("'json' | 'xlsx'"),
      'id?': type('string'),
      'message?': type('string'),
      'message__icontains?': type('string'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'phone?': type('string'),
      'phone__icontains?': type('string'),
      'price?': type('string'),
      'price__gt?': type('string'),
      'price__gte?': type('string'),
      'price__lt?': type('string'),
      'price__lte?': type('string'),
      'provider?': type("'twilio' | 'smsapi'"),
      'provider__in?': type('string'),
      'received_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'received_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'received_at__gt?': type('string'),
      'received_at__gt_or_isnull?': type('string'),
      'received_at__gte?': type('string'),
      'received_at__gte_or_isnull?': type('string'),
      'received_at__lt?': type('string'),
      'received_at__lt_or_isnull?': type('string'),
      'received_at__lte?': type('string'),
      'received_at__lte_or_isnull?': type('string'),
      'search?': type('string'),
      'segments_count?': type('string'),
      'segments_count__gt?': type('string'),
      'segments_count__gte?': type('string'),
      'segments_count__lt?': type('string'),
      'segments_count__lte?': type('string'),
      'sent_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'sent_at__gt?': type('string'),
      'sent_at__gt_or_isnull?': type('string'),
      'sent_at__gte?': type('string'),
      'sent_at__gte_or_isnull?': type('string'),
      'sent_at__lt?': type('string'),
      'sent_at__lt_or_isnull?': type('string'),
      'sent_at__lte?': type('string'),
      'sent_at__lte_or_isnull?': type('string'),
      'state?': type("'queued' | 'over_quota' | 'sent' | 'failed' | 'received'"),
      'state__in?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postSms: oc
    .route({ method: 'POST', path: '/sms/', tags: ['sms'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'alphanumeric_sender_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error?': type('string | null'),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
        ),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: type('string.uuid'),
        'message?': type('string | null'),
        notification: type('string.url'),
        phone: type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'segments_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        sender: type('string.url'),
        sent_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: EmailStateEnumSchema,
        url: type('string.url'),
      }),
    ),
  getSmsId: oc
    .route({ method: 'GET', path: '/sms/{id}/', tags: ['sms'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putSmsId: oc
    .route({ method: 'PUT', path: '/sms/{id}/', tags: ['sms'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'alphanumeric_sender_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error?': type('string | null'),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
        ),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'message?': type('string | null'),
        notification: type('string.url'),
        phone: type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'segments_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        sender: type('string.url'),
        sent_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: EmailStateEnumSchema,
        url: type('string.url'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchSmsId: oc
    .route({ method: 'PATCH', path: '/sms/{id}/', tags: ['sms'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'alphanumeric_sender_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error?': type('string | null'),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
        ),
        'failed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'message?': type('string | null'),
        'notification?': type('string.url'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'received_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'segments_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sender?': type('string.url'),
        'sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'state?': EmailStateEnumSchema,
        'url?': type('string.url'),
      }),
    ),
  postSmsIdResend: oc
    .route({ method: 'POST', path: '/sms/{id}/resend/', tags: ['sms'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'alphanumeric_sender_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error?': type('string | null'),
        'external_id?': type('string').narrow(
          (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
        ),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'message?': type('string | null'),
        notification: type('string.url'),
        phone: type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        received_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'segments_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        sender: type('string.url'),
        sent_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: EmailStateEnumSchema,
        url: type('string.url'),
      }),
    ),
  getTaskAddressFeatures: oc
    .route({ method: 'GET', path: '/task_address_features/', tags: ['task_address_features'] })
    .input(
      type({
        'account?': type('string'),
        'assignee?': type('string'),
        'category?': type("'assignment' | 'pick_up' | 'drop_off' | 'warehouse'"),
        'complete_after__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_after__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_after__gt?': type('string'),
        'complete_after__gt_or_isnull?': type('string'),
        'complete_after__gte?': type('string'),
        'complete_after__gte_or_isnull?': type('string'),
        'complete_after__lt?': type('string'),
        'complete_after__lt_or_isnull?': type('string'),
        'complete_after__lte?': type('string'),
        'complete_after__lte_or_isnull?': type('string'),
        'complete_before__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_before__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_before__gt?': type('string'),
        'complete_before__gt_or_isnull?': type('string'),
        'complete_before__gte?': type('string'),
        'complete_before__gte_or_isnull?': type('string'),
        'complete_before__lt?': type('string'),
        'complete_before__lt_or_isnull?': type('string'),
        'complete_before__lte?': type('string'),
        'complete_before__lte_or_isnull?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'owner?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'position__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'position__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'position__gt?': type('string'),
        'position__gt_or_isnull?': type('string'),
        'position__gte?': type('string'),
        'position__gte_or_isnull?': type('string'),
        'position__lt?': type('string'),
        'position__lt_or_isnull?': type('string'),
        'position__lte?': type('string'),
        'position__lte_or_isnull?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
      }),
    ),
  getTaskAddressFeaturesId: oc
    .route({ method: 'GET', path: '/task_address_features/{id}/', tags: ['task_address_features'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getTaskCommands: oc
    .route({ method: 'GET', path: '/task_commands/', tags: ['task_commands'] })
    .input(
      type({
        'accepted_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'accepted_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'accepted_at__gt?': type('string'),
        'accepted_at__gt_or_isnull?': type('string'),
        'accepted_at__gte?': type('string'),
        'accepted_at__gte_or_isnull?': type('string'),
        'accepted_at__lt?': type('string'),
        'accepted_at__lt_or_isnull?': type('string'),
        'accepted_at__lte?': type('string'),
        'accepted_at__lte_or_isnull?': type('string'),
        'action?': type(
          "'update' | 'reassign' | 'assign' | 'accept' | 'unaccept' | 'reject' | 'unassign' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away'",
        ),
        'assignee?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'rejected_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'rejected_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'rejected_at__gt?': type('string'),
        'rejected_at__gt_or_isnull?': type('string'),
        'rejected_at__gte?': type('string'),
        'rejected_at__gte_or_isnull?': type('string'),
        'rejected_at__lt?': type('string'),
        'rejected_at__lt_or_isnull?': type('string'),
        'rejected_at__lte?': type('string'),
        'rejected_at__lte_or_isnull?': type('string'),
        'state?': type("'pending' | 'accepted' | 'rejected'"),
        'task?': type('string'),
        'task__account?': type('string'),
        'time?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'user?': type('string'),
      }),
    ),
  postTaskCommands: oc
    .route({ method: 'POST', path: '/task_commands/', tags: ['task_commands'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        'accepted_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        account: type('string.url'),
        action: ActionEnumSchema,
        'assignee?': type('string.url | null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error_message?': type('string'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        id: type('string.uuid'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string').describe('Task command notes'),
        'rejected_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'state?': TaskCommandStateEnumSchema,
        task: type('string.url'),
        'task_data?': TaskCommandTaskDataSchema,
        time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        user: type('string.url'),
      }),
    ),
  getTaskCommandsId: oc
    .route({ method: 'GET', path: '/task_commands/{id}/', tags: ['task_commands'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putTaskCommandsId: oc
    .route({ method: 'PUT', path: '/task_commands/{id}/', tags: ['task_commands'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'accepted_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        account: type('string.url'),
        action: ActionEnumSchema,
        'assignee?': type('string.url | null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'error_message?': type('string'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string').describe('Task command notes'),
        'rejected_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'state?': TaskCommandStateEnumSchema,
        task: type('string.url'),
        'task_data?': TaskCommandTaskDataSchema,
        time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        user: type('string.url'),
      }),
    ),
  getTaskEventTracks: oc
    .route({ method: 'GET', path: '/task_event_tracks/', tags: ['task_event_tracks'] })
    .input(
      type({
        'assignee?': type('string.uuid'),
        'assignee__in?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'event?': type(
          "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
        ),
        'format?': type("'json' | 'xlsx'"),
        'from_state?': type(
          "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
        ),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'task?': type('string.uuid'),
        'task__in?': type('string'),
        'to_state?': type(
          "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
        ),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'user?': type('string.uuid'),
        'user__in?': type('string'),
      }),
    ),
  getTaskEventTracksId: oc
    .route({ method: 'GET', path: '/task_event_tracks/{id}/', tags: ['task_event_tracks'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getTaskEvents: oc
    .route({
      method: 'GET',
      path: '/task_events/',
      tags: ['task_events'],
      description:
        'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
    })
    .input(
      type({
        'assignee?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'event?': type(
          "'create' | 'assign' | 'unassign' | 'reject' | 'accept' | 'unaccept' | 'transit' | 'activate' | 'complete' | 'fail' | 'cancel' | 'assignee_near' | 'assignee_away' | 'updated'",
        ),
        'event__in?': type('string'),
        'field?': type("'' | 'state' | 'assignee_proximity'"),
        'format?': type("'json' | 'xlsx'"),
        'from_state?': type(
          "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
        ),
        'from_state__in?': type('string'),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'task?': type('string'),
        'task__account?': type('string'),
        'to_state?': type(
          "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled' | 'away' | 'near'",
        ),
        'to_state__in?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'user?': type('string'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getTaskExports: oc
    .route({
      method: 'GET',
      path: '/task_exports/',
      tags: ['task_exports'],
      description:
        "This view has multiple renderer classes available: `json` and `xlsx`. In order to export the data as an excel file, just set query argument `format` to `xlsx`.When downloading `xlsx` format, use Accept header `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet; version=...`\n\nThe user can request what fields and in what order will be rendered using query argument `fields`. This is a comma separated list of field names used in the API. Available fields are visible in the example.\nAlso metafields can be added to the response. For this just add them as fields, using structure `metafields__{metafield.namespace}:{metafield.key}`. \n\nWhen exporting to **excel**, the column names may be changed based on account metafield names or pre-defined field name and width mapping.\n\nChanges in version 2.2.1:\n * field names have been updated to reflect the Task fields schema and filters.\n * Invalid fields in fields request will return a ValidationError.\n * Account filter is required.\n * AccountRole display name is annotated to user objects.\n * 'task_event_notes' is dropped.\n * 'contact_phone' and 'contact_email' is replaced with 'contact_phones' and 'contact_emails'.\n",
    })
    .input(
      type({
        'account?': type('string.uuid'),
        'account__in?': type('string'),
        'address__apartment_number?': type('string'),
        'address__apartment_number__icontains?': type('string'),
        'address__apartment_number__in?': type('string'),
        'address__apartment_number__iregex?': type('string'),
        'address__apartment_number__istartswith?': type('string'),
        'address__apartment_number__search?': type('string'),
        'address__city?': type('string'),
        'address__city__icontains?': type('string'),
        'address__city__in?': type('string'),
        'address__city__iregex?': type('string'),
        'address__city__istartswith?': type('string'),
        'address__city__search?': type('string'),
        'address__country?': type('string'),
        'address__country__icontains?': type('string'),
        'address__country__in?': type('string'),
        'address__country__iregex?': type('string'),
        'address__country__istartswith?': type('string'),
        'address__country__search?': type('string'),
        'address__country_code?': type('string'),
        'address__country_code__icontains?': type('string'),
        'address__country_code__in?': type('string'),
        'address__country_code__iregex?': type('string'),
        'address__country_code__istartswith?': type('string'),
        'address__country_code__search?': type('string'),
        'address__formatted_address?': type('string'),
        'address__formatted_address__icontains?': type('string'),
        'address__formatted_address__in?': type('string'),
        'address__formatted_address__iregex?': type('string'),
        'address__formatted_address__istartswith?': type('string'),
        'address__formatted_address__search?': type('string'),
        'address__geocode_failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocode_failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocode_failed_at__gt?': type('string'),
        'address__geocode_failed_at__gt_or_isnull?': type('string'),
        'address__geocode_failed_at__gte?': type('string'),
        'address__geocode_failed_at__gte_or_isnull?': type('string'),
        'address__geocode_failed_at__lt?': type('string'),
        'address__geocode_failed_at__lt_or_isnull?': type('string'),
        'address__geocode_failed_at__lte?': type('string'),
        'address__geocode_failed_at__lte_or_isnull?': type('string'),
        'address__geocoded_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocoded_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'address__geocoded_at__gt?': type('string'),
        'address__geocoded_at__gt_or_isnull?': type('string'),
        'address__geocoded_at__gte?': type('string'),
        'address__geocoded_at__gte_or_isnull?': type('string'),
        'address__geocoded_at__lt?': type('string'),
        'address__geocoded_at__lt_or_isnull?': type('string'),
        'address__geocoded_at__lte?': type('string'),
        'address__geocoded_at__lte_or_isnull?': type('string'),
        'address__google_place_id?': type('string'),
        'address__google_place_id__icontains?': type('string'),
        'address__google_place_id__in?': type('string'),
        'address__google_place_id__iregex?': type('string'),
        'address__google_place_id__istartswith?': type('string'),
        'address__google_place_id__search?': type('string'),
        'address__house_number?': type('string'),
        'address__house_number__icontains?': type('string'),
        'address__house_number__in?': type('string'),
        'address__house_number__iregex?': type('string'),
        'address__house_number__istartswith?': type('string'),
        'address__house_number__search?': type('string'),
        'address__point_of_interest?': type('string'),
        'address__point_of_interest__icontains?': type('string'),
        'address__point_of_interest__in?': type('string'),
        'address__point_of_interest__iregex?': type('string'),
        'address__point_of_interest__istartswith?': type('string'),
        'address__point_of_interest__search?': type('string'),
        'address__postal_code?': type('string'),
        'address__postal_code__icontains?': type('string'),
        'address__postal_code__in?': type('string'),
        'address__postal_code__iregex?': type('string'),
        'address__postal_code__istartswith?': type('string'),
        'address__postal_code__search?': type('string'),
        'address__raw_address?': type('string'),
        'address__raw_address__icontains?': type('string'),
        'address__raw_address__in?': type('string'),
        'address__raw_address__iregex?': type('string'),
        'address__raw_address__istartswith?': type('string'),
        'address__raw_address__search?': type('string'),
        'address__state?': type('string'),
        'address__state__icontains?': type('string'),
        'address__state__in?': type('string'),
        'address__state__iregex?': type('string'),
        'address__state__istartswith?': type('string'),
        'address__state__search?': type('string'),
        'address__street?': type('string'),
        'address__street__icontains?': type('string'),
        'address__street__in?': type('string'),
        'address__street__iregex?': type('string'),
        'address__street__istartswith?': type('string'),
        'address__street__search?': type('string'),
        'address_data?': type('string'),
        'address_id?': type('string'),
        'address_id__in?': type('string'),
        'address_id__isnull?': type('string'),
        'assignee?': type('string.uuid'),
        'assignee__email?': type('string'),
        'assignee__email__icontains?': type('string'),
        'assignee__email__iregex?': type('string'),
        'assignee__email__isnull?': type('string'),
        'assignee__email__istartswith?': type('string'),
        'assignee__email__search?': type('string'),
        'assignee__first_name?': type('string'),
        'assignee__first_name__icontains?': type('string'),
        'assignee__first_name__iregex?': type('string'),
        'assignee__first_name__isnull?': type('string'),
        'assignee__first_name__istartswith?': type('string'),
        'assignee__first_name__search?': type('string'),
        'assignee__in?': type('string'),
        'assignee__last_name?': type('string'),
        'assignee__last_name__icontains?': type('string'),
        'assignee__last_name__iregex?': type('string'),
        'assignee__last_name__isnull?': type('string'),
        'assignee__last_name__istartswith?': type('string'),
        'assignee__last_name__search?': type('string'),
        'assignee__phone?': type('string'),
        'assignee__phone__icontains?': type('string'),
        'assignee__phone__iregex?': type('string'),
        'assignee__phone__isnull?': type('string'),
        'assignee__phone__istartswith?': type('string'),
        'assignee__phone__search?': type('string'),
        'assignee_id?': type('string'),
        'assignee_id__in?': type('string'),
        'assignee_id__isnull?': type('string'),
        'assignee_proximity?': type("'away' | 'near'"),
        'assignee_proximity__in?': type('string'),
        'barcodes__contained_by?': type('string'),
        'barcodes__contains?': type('string'),
        'barcodes__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'barcodes__overlap?': type('string'),
        'cancelled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cancelled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'cancelled_at__gt?': type('string'),
        'cancelled_at__gt_or_isnull?': type('string'),
        'cancelled_at__gte?': type('string'),
        'cancelled_at__gte_or_isnull?': type('string'),
        'cancelled_at__lt?': type('string'),
        'cancelled_at__lt_or_isnull?': type('string'),
        'cancelled_at__lte?': type('string'),
        'cancelled_at__lte_or_isnull?': type('string'),
        'category?': type("'assignment' | 'pick_up' | 'drop_off' | 'warehouse'"),
        'category__in?': type('string'),
        'complete_after__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_after__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_after__gt?': type('string'),
        'complete_after__gt_or_isnull?': type('string'),
        'complete_after__gte?': type('string'),
        'complete_after__gte_or_isnull?': type('string'),
        'complete_after__lt?': type('string'),
        'complete_after__lt_or_isnull?': type('string'),
        'complete_after__lte?': type('string'),
        'complete_after__lte_or_isnull?': type('string'),
        'complete_before__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_before__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'complete_before__gt?': type('string'),
        'complete_before__gt_or_isnull?': type('string'),
        'complete_before__gte?': type('string'),
        'complete_before__gte_or_isnull?': type('string'),
        'complete_before__lt?': type('string'),
        'complete_before__lt_or_isnull?': type('string'),
        'complete_before__lte?': type('string'),
        'complete_before__lte_or_isnull?': type('string'),
        'completed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'completed_at__gt?': type('string'),
        'completed_at__gt_or_isnull?': type('string'),
        'completed_at__gte?': type('string'),
        'completed_at__gte_or_isnull?': type('string'),
        'completed_at__lt?': type('string'),
        'completed_at__lt_or_isnull?': type('string'),
        'completed_at__lte?': type('string'),
        'completed_at__lte_or_isnull?': type('string'),
        'contact__company__icontains?': type('string'),
        'contact__company__in?': type('string'),
        'contact__company__iregex?': type('string'),
        'contact__company__istartswith?': type('string'),
        'contact__company__search?': type('string'),
        'contact__email?': type('string'),
        'contact__email__icontains?': type('string'),
        'contact__email__in?': type('string'),
        'contact__email__iregex?': type('string'),
        'contact__email__istartswith?': type('string'),
        'contact__email__search?': type('string'),
        'contact__emails__contained_by?': type('string'),
        'contact__emails__contains?': type('string'),
        'contact__emails__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__emails__overlap?': type('string'),
        'contact__name?': type('string'),
        'contact__name__icontains?': type('string'),
        'contact__name__in?': type('string'),
        'contact__name__iregex?': type('string'),
        'contact__name__istartswith?': type('string'),
        'contact__name__search?': type('string'),
        'contact__notes?': type('string'),
        'contact__notes__icontains?': type('string'),
        'contact__notes__in?': type('string'),
        'contact__notes__iregex?': type('string'),
        'contact__notes__istartswith?': type('string'),
        'contact__notes__search?': type('string'),
        'contact__phone?': type('string'),
        'contact__phone__icontains?': type('string'),
        'contact__phone__in?': type('string'),
        'contact__phone__iregex?': type('string'),
        'contact__phone__istartswith?': type('string'),
        'contact__phone__search?': type('string'),
        'contact__phones__contained_by?': type('string'),
        'contact__phones__contains?': type('string'),
        'contact__phones__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contact__phones__overlap?': type('string'),
        'contact_data?': type('string'),
        'contact_id?': type('string'),
        'contact_id__in?': type('string'),
        'contact_id__isnull?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'created_by?': type('string'),
        'created_by__in?': type('string'),
        'created_by__isnull?': type('string'),
        'description?': type('string'),
        'description__icontains?': type('string'),
        'description__iregex?': type('string'),
        'description__istartswith?': type('string'),
        'description__search?': type('string'),
        'duration?': type('string'),
        'duration__gt?': type('string'),
        'duration__gte?': type('string'),
        'duration__lt?': type('string'),
        'duration__lte?': type('string'),
        'external_id?': type('string'),
        'external_id__icontains?': type('string'),
        'external_id__in?': type('string'),
        'external_id__iregex?': type('string'),
        'external_id__isnull?': type('string'),
        'external_id__istartswith?': type('string'),
        'external_id__search?': type('string'),
        'fields?': type('string'),
        'format?': type("'json' | 'xlsx'"),
        'id?': type('string'),
        'id__in?': type('string'),
        'is_optimal?': type('string'),
        'is_optimal__isnull?': type('string'),
        'metadata__accepted_distance?': type('string'),
        'metadata__accepted_distance__gt?': type('string'),
        'metadata__accepted_distance__gte?': type('string'),
        'metadata__accepted_distance__lt?': type('string'),
        'metadata__accepted_distance__lte?': type('string'),
        'metadata__accepted_duration?': type('string'),
        'metadata__accepted_duration__gt?': type('string'),
        'metadata__accepted_duration__gte?': type('string'),
        'metadata__accepted_duration__lt?': type('string'),
        'metadata__accepted_duration__lte?': type('string'),
        'metadata__active_distance?': type('string'),
        'metadata__active_distance__gt?': type('string'),
        'metadata__active_distance__gte?': type('string'),
        'metadata__active_distance__lt?': type('string'),
        'metadata__active_distance__lte?': type('string'),
        'metadata__active_duration?': type('string'),
        'metadata__active_duration__gt?': type('string'),
        'metadata__active_duration__gte?': type('string'),
        'metadata__active_duration__lt?': type('string'),
        'metadata__active_duration__lte?': type('string'),
        'metadata__assigned_distance?': type('string'),
        'metadata__assigned_distance__gt?': type('string'),
        'metadata__assigned_distance__gte?': type('string'),
        'metadata__assigned_distance__lt?': type('string'),
        'metadata__assigned_distance__lte?': type('string'),
        'metadata__assigned_duration?': type('string'),
        'metadata__assigned_duration__gt?': type('string'),
        'metadata__assigned_duration__gte?': type('string'),
        'metadata__assigned_duration__lt?': type('string'),
        'metadata__assigned_duration__lte?': type('string'),
        'metadata__cancelled_distance?': type('string'),
        'metadata__cancelled_distance__gt?': type('string'),
        'metadata__cancelled_distance__gte?': type('string'),
        'metadata__cancelled_distance__lt?': type('string'),
        'metadata__cancelled_distance__lte?': type('string'),
        'metadata__cancelled_duration?': type('string'),
        'metadata__cancelled_duration__gt?': type('string'),
        'metadata__cancelled_duration__gte?': type('string'),
        'metadata__cancelled_duration__lt?': type('string'),
        'metadata__cancelled_duration__lte?': type('string'),
        'metadata__completed_distance?': type('string'),
        'metadata__completed_distance__gt?': type('string'),
        'metadata__completed_distance__gte?': type('string'),
        'metadata__completed_distance__lt?': type('string'),
        'metadata__completed_distance__lte?': type('string'),
        'metadata__completed_duration?': type('string'),
        'metadata__completed_duration__gt?': type('string'),
        'metadata__completed_duration__gte?': type('string'),
        'metadata__completed_duration__lt?': type('string'),
        'metadata__completed_duration__lte?': type('string'),
        'metadata__documents_count?': type('string'),
        'metadata__documents_count__gt?': type('string'),
        'metadata__documents_count__gte?': type('string'),
        'metadata__documents_count__lt?': type('string'),
        'metadata__documents_count__lte?': type('string'),
        'metadata__events_count?': type('string'),
        'metadata__events_count__gt?': type('string'),
        'metadata__events_count__gte?': type('string'),
        'metadata__events_count__lt?': type('string'),
        'metadata__events_count__lte?': type('string'),
        'metadata__failed_distance?': type('string'),
        'metadata__failed_distance__gt?': type('string'),
        'metadata__failed_distance__gte?': type('string'),
        'metadata__failed_distance__lt?': type('string'),
        'metadata__failed_distance__lte?': type('string'),
        'metadata__failed_duration?': type('string'),
        'metadata__failed_duration__gt?': type('string'),
        'metadata__failed_duration__gte?': type('string'),
        'metadata__failed_duration__lt?': type('string'),
        'metadata__failed_duration__lte?': type('string'),
        'metadata__forms_completed_count?': type('string'),
        'metadata__forms_completed_count__gt?': type('string'),
        'metadata__forms_completed_count__gte?': type('string'),
        'metadata__forms_completed_count__lt?': type('string'),
        'metadata__forms_completed_count__lte?': type('string'),
        'metadata__forms_count?': type('string'),
        'metadata__forms_count__gt?': type('string'),
        'metadata__forms_count__gte?': type('string'),
        'metadata__forms_count__lt?': type('string'),
        'metadata__forms_count__lte?': type('string'),
        'metadata__last_accepted_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_accepted_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_accepted_at__gt?': type('string'),
        'metadata__last_accepted_at__gt_or_isnull?': type('string'),
        'metadata__last_accepted_at__gte?': type('string'),
        'metadata__last_accepted_at__gte_or_isnull?': type('string'),
        'metadata__last_accepted_at__lt?': type('string'),
        'metadata__last_accepted_at__lt_or_isnull?': type('string'),
        'metadata__last_accepted_at__lte?': type('string'),
        'metadata__last_accepted_at__lte_or_isnull?': type('string'),
        'metadata__last_active_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_active_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_active_at__gt?': type('string'),
        'metadata__last_active_at__gt_or_isnull?': type('string'),
        'metadata__last_active_at__gte?': type('string'),
        'metadata__last_active_at__gte_or_isnull?': type('string'),
        'metadata__last_active_at__lt?': type('string'),
        'metadata__last_active_at__lt_or_isnull?': type('string'),
        'metadata__last_active_at__lte?': type('string'),
        'metadata__last_active_at__lte_or_isnull?': type('string'),
        'metadata__last_assigned_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_assigned_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_assigned_at__gt?': type('string'),
        'metadata__last_assigned_at__gt_or_isnull?': type('string'),
        'metadata__last_assigned_at__gte?': type('string'),
        'metadata__last_assigned_at__gte_or_isnull?': type('string'),
        'metadata__last_assigned_at__lt?': type('string'),
        'metadata__last_assigned_at__lt_or_isnull?': type('string'),
        'metadata__last_assigned_at__lte?': type('string'),
        'metadata__last_assigned_at__lte_or_isnull?': type('string'),
        'metadata__last_cancelled_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_cancelled_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_cancelled_at__gt?': type('string'),
        'metadata__last_cancelled_at__gt_or_isnull?': type('string'),
        'metadata__last_cancelled_at__gte?': type('string'),
        'metadata__last_cancelled_at__gte_or_isnull?': type('string'),
        'metadata__last_cancelled_at__lt?': type('string'),
        'metadata__last_cancelled_at__lt_or_isnull?': type('string'),
        'metadata__last_cancelled_at__lte?': type('string'),
        'metadata__last_cancelled_at__lte_or_isnull?': type('string'),
        'metadata__last_completed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_completed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_completed_at__gt?': type('string'),
        'metadata__last_completed_at__gt_or_isnull?': type('string'),
        'metadata__last_completed_at__gte?': type('string'),
        'metadata__last_completed_at__gte_or_isnull?': type('string'),
        'metadata__last_completed_at__lt?': type('string'),
        'metadata__last_completed_at__lt_or_isnull?': type('string'),
        'metadata__last_completed_at__lte?': type('string'),
        'metadata__last_completed_at__lte_or_isnull?': type('string'),
        'metadata__last_failed_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_failed_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_failed_at__gt?': type('string'),
        'metadata__last_failed_at__gt_or_isnull?': type('string'),
        'metadata__last_failed_at__gte?': type('string'),
        'metadata__last_failed_at__gte_or_isnull?': type('string'),
        'metadata__last_failed_at__lt?': type('string'),
        'metadata__last_failed_at__lt_or_isnull?': type('string'),
        'metadata__last_failed_at__lte?': type('string'),
        'metadata__last_failed_at__lte_or_isnull?': type('string'),
        'metadata__last_transit_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_transit_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_transit_at__gt?': type('string'),
        'metadata__last_transit_at__gt_or_isnull?': type('string'),
        'metadata__last_transit_at__gte?': type('string'),
        'metadata__last_transit_at__gte_or_isnull?': type('string'),
        'metadata__last_transit_at__lt?': type('string'),
        'metadata__last_transit_at__lt_or_isnull?': type('string'),
        'metadata__last_transit_at__lte?': type('string'),
        'metadata__last_transit_at__lte_or_isnull?': type('string'),
        'metadata__last_unassigned_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_unassigned_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'metadata__last_unassigned_at__gt?': type('string'),
        'metadata__last_unassigned_at__gt_or_isnull?': type('string'),
        'metadata__last_unassigned_at__gte?': type('string'),
        'metadata__last_unassigned_at__gte_or_isnull?': type('string'),
        'metadata__last_unassigned_at__lt?': type('string'),
        'metadata__last_unassigned_at__lt_or_isnull?': type('string'),
        'metadata__last_unassigned_at__lte?': type('string'),
        'metadata__last_unassigned_at__lte_or_isnull?': type('string'),
        'metadata__signatures_count?': type('string'),
        'metadata__signatures_count__gt?': type('string'),
        'metadata__signatures_count__gte?': type('string'),
        'metadata__signatures_count__lt?': type('string'),
        'metadata__signatures_count__lte?': type('string'),
        'metadata__task_event_notes_count?': type('string'),
        'metadata__task_event_notes_count__gt?': type('string'),
        'metadata__task_event_notes_count__gte?': type('string'),
        'metadata__task_event_notes_count__lt?': type('string'),
        'metadata__task_event_notes_count__lte?': type('string'),
        'metadata__transit_distance?': type('string'),
        'metadata__transit_distance__gt?': type('string'),
        'metadata__transit_distance__gte?': type('string'),
        'metadata__transit_distance__lt?': type('string'),
        'metadata__transit_distance__lte?': type('string'),
        'metadata__transit_duration?': type('string'),
        'metadata__transit_duration__gt?': type('string'),
        'metadata__transit_duration__gte?': type('string'),
        'metadata__transit_duration__lt?': type('string'),
        'metadata__transit_duration__lte?': type('string'),
        'metadata__unassigned_distance?': type('string'),
        'metadata__unassigned_distance__gt?': type('string'),
        'metadata__unassigned_distance__gte?': type('string'),
        'metadata__unassigned_distance__lt?': type('string'),
        'metadata__unassigned_distance__lte?': type('string'),
        'metadata__unassigned_duration?': type('string'),
        'metadata__unassigned_duration__gt?': type('string'),
        'metadata__unassigned_duration__gte?': type('string'),
        'metadata__unassigned_duration__lt?': type('string'),
        'metadata__unassigned_duration__lte?': type('string'),
        'metafields__namespace:key?': type('string'),
        'order?': type('string.uuid'),
        'order__auto_assign?': type('string'),
        'order__created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order__created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'order__created_at__gt?': type('string'),
        'order__created_at__gt_or_isnull?': type('string'),
        'order__created_at__gte?': type('string'),
        'order__created_at__gte_or_isnull?': type('string'),
        'order__created_at__lt?': type('string'),
        'order__created_at__lt_or_isnull?': type('string'),
        'order__created_at__lte?': type('string'),
        'order__created_at__lte_or_isnull?': type('string'),
        'order__created_by?': type('string'),
        'order__created_by__in?': type('string'),
        'order__created_by__isnull?': type('string'),
        'order__external_id?': type('string'),
        'order__external_id__icontains?': type('string'),
        'order__external_id__in?': type('string'),
        'order__external_id__iregex?': type('string'),
        'order__external_id__isnull?': type('string'),
        'order__external_id__istartswith?': type('string'),
        'order__external_id__search?': type('string'),
        'order__in?': type('string'),
        'order__orderer?': type('string'),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'order__reference?': type('string'),
        'order__reference__icontains?': type('string'),
        'order__reference__in?': type('string'),
        'order__reference__iregex?': type('string'),
        'order__reference__istartswith?': type('string'),
        'order__reference__search?': type('string'),
        'order_id?': type('string'),
        'order_id__in?': type('string'),
        'order_id__isnull?': type('string'),
        'orderer?': type('string.uuid'),
        'orderer__id?': type('string'),
        'orderer__id__in?': type('string'),
        'orderer__id__isnull?': type('string'),
        'orderer__in?': type('string'),
        'orderer__name?': type('string'),
        'orderer__name__icontains?': type('string'),
        'orderer_id?': type('string'),
        'orderer_id__in?': type('string'),
        'orderer_id__isnull?': type('string'),
        'ordering?': type('string'),
        'owner_id?': type('string'),
        'owner_id__in?': type('string'),
        'owner_id__isnull?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'position__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'position__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'position__gt?': type('string'),
        'position__gt_or_isnull?': type('string'),
        'position__gte?': type('string'),
        'position__gte_or_isnull?': type('string'),
        'position__lt?': type('string'),
        'position__lt_or_isnull?': type('string'),
        'position__lte?': type('string'),
        'position__lte_or_isnull?': type('string'),
        'previous_assignees__contained_by?': type('string'),
        'previous_assignees__contains?': type('string'),
        'previous_assignees__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'previous_assignees__overlap?': type('string'),
        'priority?': type('string'),
        'priority__gt?': type('string'),
        'priority__gte?': type('string'),
        'priority__in?': type('string'),
        'priority__lt?': type('string'),
        'priority__lte?': type('string'),
        'receiver?': type('string.uuid'),
        'receiver__in?': type('string'),
        'receiver_id?': type('string'),
        'receiver_id__in?': type('string'),
        'receiver_id__isnull?': type('string'),
        'reference?': type('string'),
        'reference__icontains?': type('string'),
        'reference__in?': type('string'),
        'reference__iregex?': type('string'),
        'reference__istartswith?': type('string'),
        'reference__search?': type('string'),
        'route?': type('string.uuid'),
        'route__in?': type('string'),
        'route_id?': type('string'),
        'route_id__in?': type('string'),
        'route_id__isnull?': type('string'),
        'scheduled_time__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_time__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduled_time__gt?': type('string'),
        'scheduled_time__gt_or_isnull?': type('string'),
        'scheduled_time__gte?': type('string'),
        'scheduled_time__gte_or_isnull?': type('string'),
        'scheduled_time__lt?': type('string'),
        'scheduled_time__lt_or_isnull?': type('string'),
        'scheduled_time__lte?': type('string'),
        'scheduled_time__lte_or_isnull?': type('string'),
        'search?': type('string'),
        'size__contained_by?': type('string'),
        'size__contains?': type('string'),
        'size__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'size__overlap?': type('string'),
        'state?': type(
          "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
        ),
        'state__in?': type('string'),
        'state__in_or_isnull?': type('string'),
        'state__not_in?': type('string'),
        'state__not_in_or_isnull?': type('string'),
        'task_import?': type('string.uuid'),
        'task_import__in?': type('string'),
        'unassignee_id?': type('string'),
        'unassignee_id__in?': type('string'),
        'unassignee_id__isnull?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'updated_at_delay_latest?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
  getTaskForms: oc.route({ method: 'GET', path: '/task_forms/', tags: ['task_forms'] }).input(
    type({
      'completed?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'task?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postTaskForms: oc
    .route({ method: 'POST', path: '/task_forms/', tags: ['task_forms'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        'completed?': type('boolean'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        edit_url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        id: type('string.uuid'),
        link: type('string.url'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'pdf_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        task: type('string.url'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'view_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      }),
    ),
  getTaskFormsId: oc
    .route({ method: 'GET', path: '/task_forms/{id}/', tags: ['task_forms'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putTaskFormsId: oc
    .route({ method: 'PUT', path: '/task_forms/{id}/', tags: ['task_forms'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'completed?': type('boolean'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        edit_url: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        link: type('string.url'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'pdf_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        task: type('string.url'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'view_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchTaskFormsId: oc
    .route({ method: 'PATCH', path: '/task_forms/{id}/', tags: ['task_forms'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'completed?': type('boolean'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'edit_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'link?': type('string.url'),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
        'pdf_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'task?': type('string.url'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
        'view_url?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      }),
    ),
  getTaskImport: oc.route({ method: 'GET', path: '/task_import/', tags: ['task_import'] }).input(
    type({
      'account?': type('string'),
      'completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__gt?': type('string'),
      'completed_at__gt_or_isnull?': type('string'),
      'completed_at__gte?': type('string'),
      'completed_at__gte_or_isnull?': type('string'),
      'completed_at__lt?': type('string'),
      'completed_at__lt_or_isnull?': type('string'),
      'completed_at__lte?': type('string'),
      'completed_at__lte_or_isnull?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'failed_at__gt?': type('string'),
      'failed_at__gt_or_isnull?': type('string'),
      'failed_at__gte?': type('string'),
      'failed_at__gte_or_isnull?': type('string'),
      'failed_at__lt?': type('string'),
      'failed_at__lt_or_isnull?': type('string'),
      'failed_at__lte?': type('string'),
      'failed_at__lte_or_isnull?': type('string'),
      'format?': type("'json' | 'xlsx'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'started_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'started_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'started_at__gt?': type('string'),
      'started_at__gt_or_isnull?': type('string'),
      'started_at__gte?': type('string'),
      'started_at__gte_or_isnull?': type('string'),
      'started_at__lt?': type('string'),
      'started_at__lt_or_isnull?': type('string'),
      'started_at__lte?': type('string'),
      'started_at__lte_or_isnull?': type('string'),
      'state?': type("'pending' | 'started' | 'completed' | 'failed'"),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postTaskImport: oc
    .route({ method: 'POST', path: '/task_import/', tags: ['task_import'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        assignees: type('string.url[]'),
        'celery_task_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        completed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_by: type('string.url'),
        'errors?': type({ '[string]': 'unknown' }),
        failed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        id: type('string.uuid'),
        'mapping?': type('string.url | null'),
        started_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        state: TasksBackgroundImportStateEnumSchema,
        tasks_created: type('string.url[]'),
        tasks_data: type(type({ '[string]': 'unknown' })).array(),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getTaskImportId: oc
    .route({ method: 'GET', path: '/task_import/{id}/', tags: ['task_import'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getTaskImportMapping: oc
    .route({ method: 'GET', path: '/task_import_mapping/', tags: ['task_import_mapping'] })
    .input(
      type({
        'account?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'field_names__contained_by?': type('string'),
        'field_names__contains?': type('string'),
        'field_names__isnull?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'field_names__overlap?': type('string'),
        'format?': type("'json' | 'xlsx'"),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        field_names: type('string[]'),
        id: type('string.uuid'),
        lines: type(ImportMappingLineSchema).array(),
        url: type('string.url'),
      }),
    ),
  getTaskImportMappingId: oc
    .route({ method: 'GET', path: '/task_import_mapping/{id}/', tags: ['task_import_mapping'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getTaskMetadatas: oc
    .route({ method: 'GET', path: '/task_metadatas/', tags: ['task_metadatas'] })
    .input(
      type({
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'task?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
      }),
    ),
  getTaskMetadatasId: oc
    .route({ method: 'GET', path: '/task_metadatas/{id}/', tags: ['task_metadatas'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getTasks: oc.route({ method: 'GET', path: '/tasks/', tags: ['tasks'] }).input(
    type({
      'account?': type('string.uuid'),
      'account__in?': type('string'),
      'address__apartment_number?': type('string'),
      'address__apartment_number__icontains?': type('string'),
      'address__apartment_number__in?': type('string'),
      'address__apartment_number__iregex?': type('string'),
      'address__apartment_number__istartswith?': type('string'),
      'address__apartment_number__search?': type('string'),
      'address__city?': type('string'),
      'address__city__icontains?': type('string'),
      'address__city__in?': type('string'),
      'address__city__iregex?': type('string'),
      'address__city__istartswith?': type('string'),
      'address__city__search?': type('string'),
      'address__country?': type('string'),
      'address__country__icontains?': type('string'),
      'address__country__in?': type('string'),
      'address__country__iregex?': type('string'),
      'address__country__istartswith?': type('string'),
      'address__country__search?': type('string'),
      'address__country_code?': type('string'),
      'address__country_code__icontains?': type('string'),
      'address__country_code__in?': type('string'),
      'address__country_code__iregex?': type('string'),
      'address__country_code__istartswith?': type('string'),
      'address__country_code__search?': type('string'),
      'address__formatted_address?': type('string'),
      'address__formatted_address__icontains?': type('string'),
      'address__formatted_address__in?': type('string'),
      'address__formatted_address__iregex?': type('string'),
      'address__formatted_address__istartswith?': type('string'),
      'address__formatted_address__search?': type('string'),
      'address__geocode_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocode_failed_at__gt?': type('string'),
      'address__geocode_failed_at__gt_or_isnull?': type('string'),
      'address__geocode_failed_at__gte?': type('string'),
      'address__geocode_failed_at__gte_or_isnull?': type('string'),
      'address__geocode_failed_at__lt?': type('string'),
      'address__geocode_failed_at__lt_or_isnull?': type('string'),
      'address__geocode_failed_at__lte?': type('string'),
      'address__geocode_failed_at__lte_or_isnull?': type('string'),
      'address__geocoded_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'address__geocoded_at__gt?': type('string'),
      'address__geocoded_at__gt_or_isnull?': type('string'),
      'address__geocoded_at__gte?': type('string'),
      'address__geocoded_at__gte_or_isnull?': type('string'),
      'address__geocoded_at__lt?': type('string'),
      'address__geocoded_at__lt_or_isnull?': type('string'),
      'address__geocoded_at__lte?': type('string'),
      'address__geocoded_at__lte_or_isnull?': type('string'),
      'address__google_place_id?': type('string'),
      'address__google_place_id__icontains?': type('string'),
      'address__google_place_id__in?': type('string'),
      'address__google_place_id__iregex?': type('string'),
      'address__google_place_id__istartswith?': type('string'),
      'address__google_place_id__search?': type('string'),
      'address__house_number?': type('string'),
      'address__house_number__icontains?': type('string'),
      'address__house_number__in?': type('string'),
      'address__house_number__iregex?': type('string'),
      'address__house_number__istartswith?': type('string'),
      'address__house_number__search?': type('string'),
      'address__point_of_interest?': type('string'),
      'address__point_of_interest__icontains?': type('string'),
      'address__point_of_interest__in?': type('string'),
      'address__point_of_interest__iregex?': type('string'),
      'address__point_of_interest__istartswith?': type('string'),
      'address__point_of_interest__search?': type('string'),
      'address__postal_code?': type('string'),
      'address__postal_code__icontains?': type('string'),
      'address__postal_code__in?': type('string'),
      'address__postal_code__iregex?': type('string'),
      'address__postal_code__istartswith?': type('string'),
      'address__postal_code__search?': type('string'),
      'address__raw_address?': type('string'),
      'address__raw_address__icontains?': type('string'),
      'address__raw_address__in?': type('string'),
      'address__raw_address__iregex?': type('string'),
      'address__raw_address__istartswith?': type('string'),
      'address__raw_address__search?': type('string'),
      'address__state?': type('string'),
      'address__state__icontains?': type('string'),
      'address__state__in?': type('string'),
      'address__state__iregex?': type('string'),
      'address__state__istartswith?': type('string'),
      'address__state__search?': type('string'),
      'address__street?': type('string'),
      'address__street__icontains?': type('string'),
      'address__street__in?': type('string'),
      'address__street__iregex?': type('string'),
      'address__street__istartswith?': type('string'),
      'address__street__search?': type('string'),
      'address_data?': type('string'),
      'address_id?': type('string'),
      'address_id__in?': type('string'),
      'address_id__isnull?': type('string'),
      'assignee?': type('string.uuid'),
      'assignee__email?': type('string'),
      'assignee__email__icontains?': type('string'),
      'assignee__email__iregex?': type('string'),
      'assignee__email__isnull?': type('string'),
      'assignee__email__istartswith?': type('string'),
      'assignee__email__search?': type('string'),
      'assignee__first_name?': type('string'),
      'assignee__first_name__icontains?': type('string'),
      'assignee__first_name__iregex?': type('string'),
      'assignee__first_name__isnull?': type('string'),
      'assignee__first_name__istartswith?': type('string'),
      'assignee__first_name__search?': type('string'),
      'assignee__in?': type('string'),
      'assignee__last_name?': type('string'),
      'assignee__last_name__icontains?': type('string'),
      'assignee__last_name__iregex?': type('string'),
      'assignee__last_name__isnull?': type('string'),
      'assignee__last_name__istartswith?': type('string'),
      'assignee__last_name__search?': type('string'),
      'assignee__phone?': type('string'),
      'assignee__phone__icontains?': type('string'),
      'assignee__phone__iregex?': type('string'),
      'assignee__phone__isnull?': type('string'),
      'assignee__phone__istartswith?': type('string'),
      'assignee__phone__search?': type('string'),
      'assignee_id?': type('string'),
      'assignee_id__in?': type('string'),
      'assignee_id__isnull?': type('string'),
      'assignee_proximity?': type("'away' | 'near'"),
      'assignee_proximity__in?': type('string'),
      'barcodes__contained_by?': type('string'),
      'barcodes__contains?': type('string'),
      'barcodes__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'barcodes__overlap?': type('string'),
      'cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'cancelled_at__gt?': type('string'),
      'cancelled_at__gt_or_isnull?': type('string'),
      'cancelled_at__gte?': type('string'),
      'cancelled_at__gte_or_isnull?': type('string'),
      'cancelled_at__lt?': type('string'),
      'cancelled_at__lt_or_isnull?': type('string'),
      'cancelled_at__lte?': type('string'),
      'cancelled_at__lte_or_isnull?': type('string'),
      'category?': type("'assignment' | 'pick_up' | 'drop_off' | 'warehouse'"),
      'category__in?': type('string'),
      'complete_after__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_after__gt?': type('string'),
      'complete_after__gt_or_isnull?': type('string'),
      'complete_after__gte?': type('string'),
      'complete_after__gte_or_isnull?': type('string'),
      'complete_after__lt?': type('string'),
      'complete_after__lt_or_isnull?': type('string'),
      'complete_after__lte?': type('string'),
      'complete_after__lte_or_isnull?': type('string'),
      'complete_before__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'complete_before__gt?': type('string'),
      'complete_before__gt_or_isnull?': type('string'),
      'complete_before__gte?': type('string'),
      'complete_before__gte_or_isnull?': type('string'),
      'complete_before__lt?': type('string'),
      'complete_before__lt_or_isnull?': type('string'),
      'complete_before__lte?': type('string'),
      'complete_before__lte_or_isnull?': type('string'),
      'completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'completed_at__gt?': type('string'),
      'completed_at__gt_or_isnull?': type('string'),
      'completed_at__gte?': type('string'),
      'completed_at__gte_or_isnull?': type('string'),
      'completed_at__lt?': type('string'),
      'completed_at__lt_or_isnull?': type('string'),
      'completed_at__lte?': type('string'),
      'completed_at__lte_or_isnull?': type('string'),
      'contact__company__icontains?': type('string'),
      'contact__company__in?': type('string'),
      'contact__company__iregex?': type('string'),
      'contact__company__istartswith?': type('string'),
      'contact__company__search?': type('string'),
      'contact__email?': type('string'),
      'contact__email__icontains?': type('string'),
      'contact__email__in?': type('string'),
      'contact__email__iregex?': type('string'),
      'contact__email__istartswith?': type('string'),
      'contact__email__search?': type('string'),
      'contact__emails__contained_by?': type('string'),
      'contact__emails__contains?': type('string'),
      'contact__emails__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__emails__overlap?': type('string'),
      'contact__name?': type('string'),
      'contact__name__icontains?': type('string'),
      'contact__name__in?': type('string'),
      'contact__name__iregex?': type('string'),
      'contact__name__istartswith?': type('string'),
      'contact__name__search?': type('string'),
      'contact__notes?': type('string'),
      'contact__notes__icontains?': type('string'),
      'contact__notes__in?': type('string'),
      'contact__notes__iregex?': type('string'),
      'contact__notes__istartswith?': type('string'),
      'contact__notes__search?': type('string'),
      'contact__phone?': type('string'),
      'contact__phone__icontains?': type('string'),
      'contact__phone__in?': type('string'),
      'contact__phone__iregex?': type('string'),
      'contact__phone__istartswith?': type('string'),
      'contact__phone__search?': type('string'),
      'contact__phones__contained_by?': type('string'),
      'contact__phones__contains?': type('string'),
      'contact__phones__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__phones__overlap?': type('string'),
      'contact_data?': type('string'),
      'contact_id?': type('string'),
      'contact_id__in?': type('string'),
      'contact_id__isnull?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'created_by?': type('string'),
      'created_by__in?': type('string'),
      'created_by__isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'description?': type('string'),
      'description__icontains?': type('string'),
      'description__iregex?': type('string'),
      'description__istartswith?': type('string'),
      'description__search?': type('string'),
      'duration?': type('string'),
      'duration__gt?': type('string'),
      'duration__gte?': type('string'),
      'duration__lt?': type('string'),
      'duration__lte?': type('string'),
      'external_id?': type('string'),
      'external_id__icontains?': type('string'),
      'external_id__in?': type('string'),
      'external_id__iregex?': type('string'),
      'external_id__isnull?': type('string'),
      'external_id__istartswith?': type('string'),
      'external_id__search?': type('string'),
      'format?': type("'json' | 'xml'"),
      'id?': type('string'),
      'id__in?': type('string'),
      'is_optimal?': type('string'),
      'is_optimal__isnull?': type('string'),
      'metadata__accepted_distance?': type('string'),
      'metadata__accepted_distance__gt?': type('string'),
      'metadata__accepted_distance__gte?': type('string'),
      'metadata__accepted_distance__lt?': type('string'),
      'metadata__accepted_distance__lte?': type('string'),
      'metadata__accepted_duration?': type('string'),
      'metadata__accepted_duration__gt?': type('string'),
      'metadata__accepted_duration__gte?': type('string'),
      'metadata__accepted_duration__lt?': type('string'),
      'metadata__accepted_duration__lte?': type('string'),
      'metadata__active_distance?': type('string'),
      'metadata__active_distance__gt?': type('string'),
      'metadata__active_distance__gte?': type('string'),
      'metadata__active_distance__lt?': type('string'),
      'metadata__active_distance__lte?': type('string'),
      'metadata__active_duration?': type('string'),
      'metadata__active_duration__gt?': type('string'),
      'metadata__active_duration__gte?': type('string'),
      'metadata__active_duration__lt?': type('string'),
      'metadata__active_duration__lte?': type('string'),
      'metadata__assigned_distance?': type('string'),
      'metadata__assigned_distance__gt?': type('string'),
      'metadata__assigned_distance__gte?': type('string'),
      'metadata__assigned_distance__lt?': type('string'),
      'metadata__assigned_distance__lte?': type('string'),
      'metadata__assigned_duration?': type('string'),
      'metadata__assigned_duration__gt?': type('string'),
      'metadata__assigned_duration__gte?': type('string'),
      'metadata__assigned_duration__lt?': type('string'),
      'metadata__assigned_duration__lte?': type('string'),
      'metadata__cancelled_distance?': type('string'),
      'metadata__cancelled_distance__gt?': type('string'),
      'metadata__cancelled_distance__gte?': type('string'),
      'metadata__cancelled_distance__lt?': type('string'),
      'metadata__cancelled_distance__lte?': type('string'),
      'metadata__cancelled_duration?': type('string'),
      'metadata__cancelled_duration__gt?': type('string'),
      'metadata__cancelled_duration__gte?': type('string'),
      'metadata__cancelled_duration__lt?': type('string'),
      'metadata__cancelled_duration__lte?': type('string'),
      'metadata__completed_distance?': type('string'),
      'metadata__completed_distance__gt?': type('string'),
      'metadata__completed_distance__gte?': type('string'),
      'metadata__completed_distance__lt?': type('string'),
      'metadata__completed_distance__lte?': type('string'),
      'metadata__completed_duration?': type('string'),
      'metadata__completed_duration__gt?': type('string'),
      'metadata__completed_duration__gte?': type('string'),
      'metadata__completed_duration__lt?': type('string'),
      'metadata__completed_duration__lte?': type('string'),
      'metadata__documents_count?': type('string'),
      'metadata__documents_count__gt?': type('string'),
      'metadata__documents_count__gte?': type('string'),
      'metadata__documents_count__lt?': type('string'),
      'metadata__documents_count__lte?': type('string'),
      'metadata__events_count?': type('string'),
      'metadata__events_count__gt?': type('string'),
      'metadata__events_count__gte?': type('string'),
      'metadata__events_count__lt?': type('string'),
      'metadata__events_count__lte?': type('string'),
      'metadata__failed_distance?': type('string'),
      'metadata__failed_distance__gt?': type('string'),
      'metadata__failed_distance__gte?': type('string'),
      'metadata__failed_distance__lt?': type('string'),
      'metadata__failed_distance__lte?': type('string'),
      'metadata__failed_duration?': type('string'),
      'metadata__failed_duration__gt?': type('string'),
      'metadata__failed_duration__gte?': type('string'),
      'metadata__failed_duration__lt?': type('string'),
      'metadata__failed_duration__lte?': type('string'),
      'metadata__forms_completed_count?': type('string'),
      'metadata__forms_completed_count__gt?': type('string'),
      'metadata__forms_completed_count__gte?': type('string'),
      'metadata__forms_completed_count__lt?': type('string'),
      'metadata__forms_completed_count__lte?': type('string'),
      'metadata__forms_count?': type('string'),
      'metadata__forms_count__gt?': type('string'),
      'metadata__forms_count__gte?': type('string'),
      'metadata__forms_count__lt?': type('string'),
      'metadata__forms_count__lte?': type('string'),
      'metadata__last_accepted_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_accepted_at__gt?': type('string'),
      'metadata__last_accepted_at__gt_or_isnull?': type('string'),
      'metadata__last_accepted_at__gte?': type('string'),
      'metadata__last_accepted_at__gte_or_isnull?': type('string'),
      'metadata__last_accepted_at__lt?': type('string'),
      'metadata__last_accepted_at__lt_or_isnull?': type('string'),
      'metadata__last_accepted_at__lte?': type('string'),
      'metadata__last_accepted_at__lte_or_isnull?': type('string'),
      'metadata__last_active_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_active_at__gt?': type('string'),
      'metadata__last_active_at__gt_or_isnull?': type('string'),
      'metadata__last_active_at__gte?': type('string'),
      'metadata__last_active_at__gte_or_isnull?': type('string'),
      'metadata__last_active_at__lt?': type('string'),
      'metadata__last_active_at__lt_or_isnull?': type('string'),
      'metadata__last_active_at__lte?': type('string'),
      'metadata__last_active_at__lte_or_isnull?': type('string'),
      'metadata__last_assigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_assigned_at__gt?': type('string'),
      'metadata__last_assigned_at__gt_or_isnull?': type('string'),
      'metadata__last_assigned_at__gte?': type('string'),
      'metadata__last_assigned_at__gte_or_isnull?': type('string'),
      'metadata__last_assigned_at__lt?': type('string'),
      'metadata__last_assigned_at__lt_or_isnull?': type('string'),
      'metadata__last_assigned_at__lte?': type('string'),
      'metadata__last_assigned_at__lte_or_isnull?': type('string'),
      'metadata__last_cancelled_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_cancelled_at__gt?': type('string'),
      'metadata__last_cancelled_at__gt_or_isnull?': type('string'),
      'metadata__last_cancelled_at__gte?': type('string'),
      'metadata__last_cancelled_at__gte_or_isnull?': type('string'),
      'metadata__last_cancelled_at__lt?': type('string'),
      'metadata__last_cancelled_at__lt_or_isnull?': type('string'),
      'metadata__last_cancelled_at__lte?': type('string'),
      'metadata__last_cancelled_at__lte_or_isnull?': type('string'),
      'metadata__last_completed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_completed_at__gt?': type('string'),
      'metadata__last_completed_at__gt_or_isnull?': type('string'),
      'metadata__last_completed_at__gte?': type('string'),
      'metadata__last_completed_at__gte_or_isnull?': type('string'),
      'metadata__last_completed_at__lt?': type('string'),
      'metadata__last_completed_at__lt_or_isnull?': type('string'),
      'metadata__last_completed_at__lte?': type('string'),
      'metadata__last_completed_at__lte_or_isnull?': type('string'),
      'metadata__last_failed_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_failed_at__gt?': type('string'),
      'metadata__last_failed_at__gt_or_isnull?': type('string'),
      'metadata__last_failed_at__gte?': type('string'),
      'metadata__last_failed_at__gte_or_isnull?': type('string'),
      'metadata__last_failed_at__lt?': type('string'),
      'metadata__last_failed_at__lt_or_isnull?': type('string'),
      'metadata__last_failed_at__lte?': type('string'),
      'metadata__last_failed_at__lte_or_isnull?': type('string'),
      'metadata__last_transit_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_transit_at__gt?': type('string'),
      'metadata__last_transit_at__gt_or_isnull?': type('string'),
      'metadata__last_transit_at__gte?': type('string'),
      'metadata__last_transit_at__gte_or_isnull?': type('string'),
      'metadata__last_transit_at__lt?': type('string'),
      'metadata__last_transit_at__lt_or_isnull?': type('string'),
      'metadata__last_transit_at__lte?': type('string'),
      'metadata__last_transit_at__lte_or_isnull?': type('string'),
      'metadata__last_unassigned_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'metadata__last_unassigned_at__gt?': type('string'),
      'metadata__last_unassigned_at__gt_or_isnull?': type('string'),
      'metadata__last_unassigned_at__gte?': type('string'),
      'metadata__last_unassigned_at__gte_or_isnull?': type('string'),
      'metadata__last_unassigned_at__lt?': type('string'),
      'metadata__last_unassigned_at__lt_or_isnull?': type('string'),
      'metadata__last_unassigned_at__lte?': type('string'),
      'metadata__last_unassigned_at__lte_or_isnull?': type('string'),
      'metadata__signatures_count?': type('string'),
      'metadata__signatures_count__gt?': type('string'),
      'metadata__signatures_count__gte?': type('string'),
      'metadata__signatures_count__lt?': type('string'),
      'metadata__signatures_count__lte?': type('string'),
      'metadata__task_event_notes_count?': type('string'),
      'metadata__task_event_notes_count__gt?': type('string'),
      'metadata__task_event_notes_count__gte?': type('string'),
      'metadata__task_event_notes_count__lt?': type('string'),
      'metadata__task_event_notes_count__lte?': type('string'),
      'metadata__transit_distance?': type('string'),
      'metadata__transit_distance__gt?': type('string'),
      'metadata__transit_distance__gte?': type('string'),
      'metadata__transit_distance__lt?': type('string'),
      'metadata__transit_distance__lte?': type('string'),
      'metadata__transit_duration?': type('string'),
      'metadata__transit_duration__gt?': type('string'),
      'metadata__transit_duration__gte?': type('string'),
      'metadata__transit_duration__lt?': type('string'),
      'metadata__transit_duration__lte?': type('string'),
      'metadata__unassigned_distance?': type('string'),
      'metadata__unassigned_distance__gt?': type('string'),
      'metadata__unassigned_distance__gte?': type('string'),
      'metadata__unassigned_distance__lt?': type('string'),
      'metadata__unassigned_distance__lte?': type('string'),
      'metadata__unassigned_duration?': type('string'),
      'metadata__unassigned_duration__gt?': type('string'),
      'metadata__unassigned_duration__gte?': type('string'),
      'metadata__unassigned_duration__lt?': type('string'),
      'metadata__unassigned_duration__lte?': type('string'),
      'metafields__namespace:key?': type('string'),
      'order?': type('string.uuid'),
      'order__auto_assign?': type('string'),
      'order__created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'order__created_at__gt?': type('string'),
      'order__created_at__gt_or_isnull?': type('string'),
      'order__created_at__gte?': type('string'),
      'order__created_at__gte_or_isnull?': type('string'),
      'order__created_at__lt?': type('string'),
      'order__created_at__lt_or_isnull?': type('string'),
      'order__created_at__lte?': type('string'),
      'order__created_at__lte_or_isnull?': type('string'),
      'order__created_by?': type('string'),
      'order__created_by__in?': type('string'),
      'order__created_by__isnull?': type('string'),
      'order__external_id?': type('string'),
      'order__external_id__icontains?': type('string'),
      'order__external_id__in?': type('string'),
      'order__external_id__iregex?': type('string'),
      'order__external_id__isnull?': type('string'),
      'order__external_id__istartswith?': type('string'),
      'order__external_id__search?': type('string'),
      'order__in?': type('string'),
      'order__orderer?': type('string'),
      'order__orderer__company?': type('string'),
      'order__orderer__company__icontains?': type('string'),
      'order__orderer__company__iexact?': type('string'),
      'order__orderer__company__istartswith?': type('string'),
      'order__orderer__emails__contained_by?': type('string'),
      'order__orderer__emails__contains?': type('string'),
      'order__orderer__emails__overlap?': type('string'),
      'order__orderer__name?': type('string'),
      'order__orderer__name__icontains?': type('string'),
      'order__orderer__name__iexact?': type('string'),
      'order__orderer__name__istartswith?': type('string'),
      'order__orderer__notes?': type('string'),
      'order__orderer__notes__icontains?': type('string'),
      'order__orderer__notes__iexact?': type('string'),
      'order__orderer__notes__istartswith?': type('string'),
      'order__orderer__phones__contained_by?': type('string'),
      'order__orderer__phones__contains?': type('string'),
      'order__orderer__phones__overlap?': type('string'),
      'order__reference?': type('string'),
      'order__reference__icontains?': type('string'),
      'order__reference__in?': type('string'),
      'order__reference__iregex?': type('string'),
      'order__reference__istartswith?': type('string'),
      'order__reference__search?': type('string'),
      'order_id?': type('string'),
      'order_id__in?': type('string'),
      'order_id__isnull?': type('string'),
      'orderer?': type('string.uuid'),
      'orderer__id?': type('string'),
      'orderer__id__in?': type('string'),
      'orderer__id__isnull?': type('string'),
      'orderer__in?': type('string'),
      'orderer__name?': type('string'),
      'orderer__name__icontains?': type('string'),
      'orderer_id?': type('string'),
      'orderer_id__in?': type('string'),
      'orderer_id__isnull?': type('string'),
      'ordering?': type('string'),
      'owner_id?': type('string'),
      'owner_id__in?': type('string'),
      'owner_id__isnull?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'position__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'position__gt?': type('string'),
      'position__gt_or_isnull?': type('string'),
      'position__gte?': type('string'),
      'position__gte_or_isnull?': type('string'),
      'position__lt?': type('string'),
      'position__lt_or_isnull?': type('string'),
      'position__lte?': type('string'),
      'position__lte_or_isnull?': type('string'),
      'previous_assignees__contained_by?': type('string'),
      'previous_assignees__contains?': type('string'),
      'previous_assignees__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'previous_assignees__overlap?': type('string'),
      'priority?': type('string'),
      'priority__gt?': type('string'),
      'priority__gte?': type('string'),
      'priority__in?': type('string'),
      'priority__lt?': type('string'),
      'priority__lte?': type('string'),
      'receiver?': type('string.uuid'),
      'receiver__in?': type('string'),
      'receiver_id?': type('string'),
      'receiver_id__in?': type('string'),
      'receiver_id__isnull?': type('string'),
      'reference?': type('string'),
      'reference__icontains?': type('string'),
      'reference__in?': type('string'),
      'reference__iregex?': type('string'),
      'reference__istartswith?': type('string'),
      'reference__search?': type('string'),
      'route?': type('string.uuid'),
      'route__in?': type('string'),
      'route_id?': type('string'),
      'route_id__in?': type('string'),
      'route_id__isnull?': type('string'),
      'scheduled_time__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'scheduled_time__gt?': type('string'),
      'scheduled_time__gt_or_isnull?': type('string'),
      'scheduled_time__gte?': type('string'),
      'scheduled_time__gte_or_isnull?': type('string'),
      'scheduled_time__lt?': type('string'),
      'scheduled_time__lt_or_isnull?': type('string'),
      'scheduled_time__lte?': type('string'),
      'scheduled_time__lte_or_isnull?': type('string'),
      'search?': type('string'),
      'size__contained_by?': type('string'),
      'size__contains?': type('string'),
      'size__isnull?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'size__overlap?': type('string'),
      'state?': type(
        "'unassigned' | 'assigned' | 'accepted' | 'transit' | 'active' | 'completed' | 'failed' | 'cancelled'",
      ),
      'state__in?': type('string'),
      'state__in_or_isnull?': type('string'),
      'state__not_in?': type('string'),
      'state__not_in_or_isnull?': type('string'),
      'task_import?': type('string.uuid'),
      'task_import__in?': type('string'),
      'unassignee_id?': type('string'),
      'unassignee_id__in?': type('string'),
      'unassignee_id__isnull?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
      'updated_at_delay_latest?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  ),
  postTasks: oc
    .route({ method: 'POST', path: '/tasks/', tags: ['tasks'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        account: type('string.url'),
        actions: type({ '[string]': 'unknown' }),
        'address?': NestedAddressSchema,
        'assignee?': type('string.url | null'),
        assignee_proximity: AssigneeProximityEnumSchema,
        'auto_assign?': type('boolean'),
        'barcodes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        cancelled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?': TaskCategoryEnumSchema,
        'complete_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'complete_before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        completed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'contact?': NestedContactSchema,
        'contact_address?': type('string.url | null'),
        'contact_address_external_id?': type('string | null'),
        counts: type({ '[string]': 'unknown' }),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string'),
        'documents?': type('string.url[]'),
        'duration?': type(type({})).or('null'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        forms: type({ '[string]': 'unknown' }),
        'id?': type('string.uuid | null'),
        issues: type('string[]'),
        'metafields?': type({ '[string]': 'unknown' }),
        'order?': type('string.url | null'),
        'orderer?': type('string.url | null'),
        orderer_name: type('string'),
        'position?': type('number >= 0 & number <= 253402300799 | null'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'route?': type('string.url | null'),
        'scheduled_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'signatures?': type('string.url[]'),
        'size?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        state: TaskStateEnumSchema,
        trackers: type('string.url[]'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  postTasksReorder: oc
    .route({ method: 'POST', path: '/tasks/reorder/', tags: ['tasks'] })
    .input(
      type({
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        account: type('string.url'),
        assign_tasks: type('string.url[]'),
        assignee: type('string.url | null'),
        reorder_tasks: type('string.url[]'),
      }),
    ),
  postTasksReposition: oc
    .route({ method: 'POST', path: '/tasks/reposition/', tags: ['tasks'] })
    .input(
      type({
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        account: type('string.url'),
        actions: type({ '[string]': 'unknown' }),
        'address?': NestedAddressSchema,
        'assignee?': type('string.url | null'),
        assignee_proximity: AssigneeProximityEnumSchema,
        'auto_assign?': type('boolean'),
        'barcodes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        cancelled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?': TaskCategoryEnumSchema,
        'complete_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'complete_before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        completed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'contact?': NestedContactSchema,
        'contact_address?': type('string.url | null'),
        'contact_address_external_id?': type('string | null'),
        counts: type({ '[string]': 'unknown' }),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string'),
        'documents?': type('string.url[]'),
        'duration?': type(type({})).or('null'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        forms: type({ '[string]': 'unknown' }),
        'id?': type('string.uuid | null'),
        issues: type('string[]'),
        'metafields?': type({ '[string]': 'unknown' }),
        'order?': type('string.url | null'),
        'orderer?': type('string.url | null'),
        orderer_name: type('string'),
        'position?': type('number >= 0 & number <= 253402300799 | null'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'route?': type('string.url | null'),
        'scheduled_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'signatures?': type('string.url[]'),
        'size?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        state: TaskStateEnumSchema,
        trackers: type('string.url[]'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  getTasksId: oc
    .route({ method: 'GET', path: '/tasks/{id}/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
      }),
    ),
  putTasksId: oc
    .route({ method: 'PUT', path: '/tasks/{id}/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        account: type('string.url'),
        actions: type({ '[string]': 'unknown' }),
        'address?': NestedAddressSchema,
        'assignee?': type('string.url | null'),
        assignee_proximity: AssigneeProximityEnumSchema,
        'auto_assign?': type('boolean'),
        'barcodes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        cancelled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?': TaskCategoryEnumSchema,
        'complete_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'complete_before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        completed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'contact?': NestedContactSchema,
        'contact_address?': type('string.url | null'),
        'contact_address_external_id?': type('string | null'),
        counts: type({ '[string]': 'unknown' }),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string'),
        'documents?': type('string.url[]'),
        'duration?': type(type({})).or('null'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        forms: type({ '[string]': 'unknown' }),
        issues: type('string[]'),
        'metafields?': type({ '[string]': 'unknown' }),
        'order?': type('string.url | null'),
        'orderer?': type('string.url | null'),
        orderer_name: type('string'),
        'position?': type('number >= 0 & number <= 253402300799 | null'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'route?': type('string.url | null'),
        'scheduled_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'signatures?': type('string.url[]'),
        'size?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        state: TaskStateEnumSchema,
        trackers: type('string.url[]'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
      }),
    ),
  patchTasksId: oc
    .route({ method: 'PATCH', path: '/tasks/{id}/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'account?': type('string.url'),
        'actions?': type({ '[string]': 'unknown' }),
        'address?': NestedAddressSchema,
        'assignee?': type('string.url | null'),
        'assignee_proximity?': AssigneeProximityEnumSchema,
        'auto_assign?': type('boolean'),
        'barcodes?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
          ),
        ).array(),
        'cancelled_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?': TaskCategoryEnumSchema,
        'complete_after?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'complete_before?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'completed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'contact?': NestedContactSchema,
        'contact_address?': type('string.url | null'),
        'contact_address_external_id?': type('string | null'),
        'counts?': type({ '[string]': 'unknown' }),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'description?': type('string'),
        'documents?': type('string.url[]'),
        'duration?': type(type({})).or('null'),
        'external_id?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'forms?': type({ '[string]': 'unknown' }),
        'issues?': type('string[]'),
        'metafields?': type({ '[string]': 'unknown' }),
        'order?': type('string.url | null'),
        'orderer?': type('string.url | null'),
        'orderer_name?': type('string'),
        'position?': type('number >= 0 & number <= 253402300799 | null'),
        'priority?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'reference?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'route?': type('string.url | null'),
        'scheduled_time?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'signatures?': type('string.url[]'),
        'size?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
        'state?': TaskStateEnumSchema,
        'trackers?': type('string.url[]'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
      }),
    ),
  postTasksIdAccept: oc
    .route({ method: 'POST', path: '/tasks/{id}/accept/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  postTasksIdAccountChange: oc
    .route({ method: 'POST', path: '/tasks/{id}/account_change/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        account: type('string.url'),
      }),
    ),
  postTasksIdActivate: oc
    .route({ method: 'POST', path: '/tasks/{id}/activate/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  postTasksIdAssign: oc
    .route({ method: 'POST', path: '/tasks/{id}/assign/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        assignee: type('string.url'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  postTasksIdCancel: oc
    .route({ method: 'POST', path: '/tasks/{id}/cancel/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  postTasksIdComplete: oc
    .route({ method: 'POST', path: '/tasks/{id}/complete/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  getTasksIdDocuments: oc
    .route({ method: 'GET', path: '/tasks/{id}/documents/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
      }),
    ),
  getTasksIdEvents: oc
    .route({ method: 'GET', path: '/tasks/{id}/events/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
      }),
    ),
  postTasksIdFail: oc
    .route({ method: 'POST', path: '/tasks/{id}/fail/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  postTasksIdReject: oc
    .route({ method: 'POST', path: '/tasks/{id}/reject/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  getTasksIdSignatures: oc
    .route({ method: 'GET', path: '/tasks/{id}/signatures/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
      }),
    ),
  postTasksIdTransit: oc
    .route({ method: 'POST', path: '/tasks/{id}/transit/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  postTasksIdUnaccept: oc
    .route({ method: 'POST', path: '/tasks/{id}/unaccept/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  postTasksIdUnassign: oc
    .route({ method: 'POST', path: '/tasks/{id}/unassign/', tags: ['tasks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'order__orderer__company?': type('string'),
        'order__orderer__company__icontains?': type('string'),
        'order__orderer__company__iexact?': type('string'),
        'order__orderer__company__istartswith?': type('string'),
        'order__orderer__emails__contained_by?': type('string'),
        'order__orderer__emails__contains?': type('string'),
        'order__orderer__emails__overlap?': type('string'),
        'order__orderer__name?': type('string'),
        'order__orderer__name__icontains?': type('string'),
        'order__orderer__name__iexact?': type('string'),
        'order__orderer__name__istartswith?': type('string'),
        'order__orderer__notes?': type('string'),
        'order__orderer__notes__icontains?': type('string'),
        'order__orderer__notes__iexact?': type('string'),
        'order__orderer__notes__istartswith?': type('string'),
        'order__orderer__phones__contained_by?': type('string'),
        'order__orderer__phones__contains?': type('string'),
        'order__orderer__phones__overlap?': type('string'),
        'location?': type(LocationSchema).or('null'),
        'notes?': type('string'),
      }),
    ),
  getTimeLocationFeatures: oc
    .route({ method: 'GET', path: '/time_location_features/', tags: ['time_location_features'] })
    .input(
      type({
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': type("'unknown' | 'stopped' | 'moving'"),
        'time__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'time__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'time__gt?': type('string'),
        'time__gt_or_isnull?': type('string'),
        'time__gte?': type('string'),
        'time__gte_or_isnull?': type('string'),
        'time__lt?': type('string'),
        'time__lt_or_isnull?': type('string'),
        'time__lte?': type('string'),
        'time__lte_or_isnull?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'user?': type('string'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        'accuracy?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'altitude?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'heading?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        id: type('string.uuid'),
        location: LocationSchema,
        model: type('string'),
        source: type('string'),
        'speed?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'state?': TimeLocationStateEnumSchema,
        time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        user: type('string.url'),
      }),
    ),
  getTimeLocationFeaturesId: oc
    .route({
      method: 'GET',
      path: '/time_location_features/{id}/',
      tags: ['time_location_features'],
    })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putTimeLocationFeaturesId: oc
    .route({
      method: 'PUT',
      path: '/time_location_features/{id}/',
      tags: ['time_location_features'],
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'accuracy?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'altitude?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'heading?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        location: LocationSchema,
        model: type('string'),
        source: type('string'),
        'speed?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'state?': TimeLocationStateEnumSchema,
        time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        user: type('string.url'),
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchTimeLocationFeaturesId: oc
    .route({
      method: 'PATCH',
      path: '/time_location_features/{id}/',
      tags: ['time_location_features'],
    })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'accuracy?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'altitude?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'heading?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'location?': LocationSchema,
        'model?': type('string'),
        'source?': type('string'),
        'speed?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'state?': TimeLocationStateEnumSchema,
        'time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user?': type('string.url'),
      }),
    ),
  getTimeLocations: oc
    .route({ method: 'GET', path: '/time_locations/', tags: ['time_locations'] })
    .input(
      type({
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': type("'unknown' | 'stopped' | 'moving'"),
        'time__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'time__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'time__gt?': type('string'),
        'time__gt_or_isnull?': type('string'),
        'time__gte?': type('string'),
        'time__gte_or_isnull?': type('string'),
        'time__lt?': type('string'),
        'time__lt_or_isnull?': type('string'),
        'time__lte?': type('string'),
        'time__lte_or_isnull?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'user?': type('string'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        'accuracy?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'altitude?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'battery_level?': type(type('string').and(/^-?\d{0,1}(?:\.\d{0,3})?$/)).or('null'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'heading?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        id: type('string.uuid'),
        location: LocationSchema,
        source: type('string'),
        'speed?': type('number.integer >= -2147483648 & number.integer <= 2147483647 | null'),
        'state?': TimeLocationStateEnumSchema,
        time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        user: type('string.url'),
      }),
    ),
  getTimeLocationsId: oc
    .route({ method: 'GET', path: '/time_locations/{id}/', tags: ['time_locations'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getTrackers: oc.route({ method: 'GET', path: '/trackers/', tags: ['trackers'] }).input(
    type({
      'account?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
    }),
  ),
  postTrackers: oc
    .route({ method: 'POST', path: '/trackers/', tags: ['trackers'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'active_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'active_states?': type(TaskStateEnumSchema).array(),
        'active_until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'autozoom?': type('boolean'),
        created_by: type('string.url'),
        id: type('string.uuid'),
        'max_zoom_level?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'queued_states?': type(TaskStateEnumSchema).array(),
        reviewed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reviews_allowed?': type('boolean'),
        'show_call_action?': type('boolean'),
        'show_destination?': type('boolean'),
        'show_driver_info?': type('boolean'),
        'show_eta?': type('boolean'),
        'show_logo?': type('boolean'),
        'show_path?': type('boolean'),
        'show_predicted_delivery?': type('boolean'),
        'show_sms_action?': type('boolean'),
        tasks: type('string.url[]'),
        tracking_page_url: type('string.url'),
        url: type('string.url'),
      }),
    ),
  getTrackersId: oc
    .route({ method: 'GET', path: '/trackers/{id}/', tags: ['trackers'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putTrackersId: oc
    .route({ method: 'PUT', path: '/trackers/{id}/', tags: ['trackers'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        'active_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'active_states?': type(TaskStateEnumSchema).array(),
        'active_until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'autozoom?': type('boolean'),
        created_by: type('string.url'),
        'max_zoom_level?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'queued_states?': type(TaskStateEnumSchema).array(),
        reviewed_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reviews_allowed?': type('boolean'),
        'show_call_action?': type('boolean'),
        'show_destination?': type('boolean'),
        'show_driver_info?': type('boolean'),
        'show_eta?': type('boolean'),
        'show_logo?': type('boolean'),
        'show_path?': type('boolean'),
        'show_predicted_delivery?': type('boolean'),
        'show_sms_action?': type('boolean'),
        tasks: type('string.url[]'),
        tracking_page_url: type('string.url'),
        url: type('string.url'),
      }),
    ),
  patchTrackersId: oc
    .route({ method: 'PATCH', path: '/trackers/{id}/', tags: ['trackers'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'active_from?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'active_states?': type(TaskStateEnumSchema).array(),
        'active_until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'autozoom?': type('boolean'),
        'created_by?': type('string.url'),
        'max_zoom_level?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ),
        'queued_states?': type(TaskStateEnumSchema).array(),
        'reviewed_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'reviews_allowed?': type('boolean'),
        'show_call_action?': type('boolean'),
        'show_destination?': type('boolean'),
        'show_driver_info?': type('boolean'),
        'show_eta?': type('boolean'),
        'show_logo?': type('boolean'),
        'show_path?': type('boolean'),
        'show_predicted_delivery?': type('boolean'),
        'show_sms_action?': type('boolean'),
        'tasks?': type('string.url[]'),
        'tracking_page_url?': type('string.url'),
        'url?': type('string.url'),
      }),
    ),
  getTrackersIdPublic: oc
    .route({ method: 'GET', path: '/trackers/{id}/public/', tags: ['trackers'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getUsers: oc.route({ method: 'GET', path: '/users/', tags: ['users'] }).input(
    type({
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xml'"),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
    }),
  ),
  postUsers: oc
    .route({ method: 'POST', path: '/users/', tags: ['users'] })
    .input(
      type({
        'format?': type("'json' | 'xml'"),
        'address?': NestedAddressSchema,
        display_name: type('string'),
        email: type('string.email'),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        id: type('string.uuid'),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'password?': type('string'),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        url: type('string.url'),
      }),
    ),
  getUsersId: oc
    .route({ method: 'GET', path: '/users/{id}/', tags: ['users'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  putUsersId: oc
    .route({ method: 'PUT', path: '/users/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'address?': NestedAddressSchema,
        display_name: type('string'),
        email: type('string.email'),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        url: type('string.url'),
      }),
    ),
  deleteUsersId: oc
    .route({ method: 'DELETE', path: '/users/{id}/', tags: ['users'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  patchUsersId: oc
    .route({ method: 'PATCH', path: '/users/{id}/', tags: ['users'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'address?': NestedAddressSchema,
        'display_name?': type('string'),
        'email?': type('string.email'),
        'first_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'last_name?': type('string').narrow(
          (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
        ),
        'phone?': type('string').narrow(
          (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
        ),
        'url?': type('string.url'),
      }),
    ),
  postUsersIdActivate: oc
    .route({ method: 'POST', path: '/users/{id}/activate/', tags: ['users'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        'password?': type('string'),
        token: type('string.uuid'),
      }),
    ),
  getUsersIdOnDuty: oc
    .route({ method: 'GET', path: '/users/{id}/on_duty/', tags: ['users'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  putUsersIdOnDuty: oc
    .route({ method: 'PUT', path: '/users/{id}/on_duty/', tags: ['users'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xml'"),
        account: type('string.url'),
      }),
    ),
  deleteUsersIdOnDuty: oc
    .route({ method: 'DELETE', path: '/users/{id}/on_duty/', tags: ['users'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") })),
  getUsersOnDutyLog: oc
    .route({ method: 'GET', path: '/users_on_duty_log/', tags: ['users_on_duty_log'] })
    .input(
      type({
        'account?': type('string'),
        'account_role?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'mode?': type("'online' | 'offline'"),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type("'on_duty' | 'off_duty'"),
        'timestamp__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp__gt?': type('string'),
        'timestamp__gt_or_isnull?': type('string'),
        'timestamp__gte?': type('string'),
        'timestamp__gte_or_isnull?': type('string'),
        'timestamp__lt?': type('string'),
        'timestamp__lt_or_isnull?': type('string'),
        'timestamp__lte?': type('string'),
        'timestamp__lte_or_isnull?': type('string'),
        'user?': type('string'),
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
      type({
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'account_role?': type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'mode?': ModeEnumSchema,
        status: StatusEnumSchema,
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user?': type('string.url'),
      }),
    ),
  getUsersOnDutyLogId: oc
    .route({ method: 'GET', path: '/users_on_duty_log/{id}/', tags: ['users_on_duty_log'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getWebhooks: oc.route({ method: 'GET', path: '/webhooks/', tags: ['webhooks'] }).input(
    type({
      'account?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'document_events?': type('string'),
      'format?': type("'json' | 'xlsx'"),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'review_events?': type('string'),
      'search?': type('string'),
      'signature_events?': type('string'),
      'state?': type("'inactive' | 'active' | 'disabled'"),
      'task_events?': type('string'),
      'version?': type('string'),
    }),
  ),
  postWebhooks: oc
    .route({ method: 'POST', path: '/webhooks/', tags: ['webhooks'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        activated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        disable_message: type('string'),
        disabled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'document_events?': type('boolean'),
        failure_count: type('number.integer'),
        'headers?': type({ '[string]': 'unknown' }),
        id: type('string.uuid'),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'review_events?': type('boolean'),
        'shared_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'signature_events?': type('boolean'),
        state: WebhookStateEnumSchema,
        target: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'task_events?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'version?': VersionEnumSchema,
      }),
    ),
  getWebhooksId: oc
    .route({ method: 'GET', path: '/webhooks/{id}/', tags: ['webhooks'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  putWebhooksId: oc
    .route({ method: 'PUT', path: '/webhooks/{id}/', tags: ['webhooks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        activated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        disable_message: type('string'),
        disabled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'document_events?': type('boolean'),
        failure_count: type('number.integer'),
        'headers?': type({ '[string]': 'unknown' }),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'review_events?': type('boolean'),
        'shared_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'signature_events?': type('boolean'),
        state: WebhookStateEnumSchema,
        target: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'task_events?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'version?': VersionEnumSchema,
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
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  patchWebhooksId: oc
    .route({ method: 'PATCH', path: '/webhooks/{id}/', tags: ['webhooks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'activated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'disable_message?': type('string'),
        'disabled_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'document_events?': type('boolean'),
        'failure_count?': type('number.integer'),
        'headers?': type({ '[string]': 'unknown' }),
        'name?': type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'review_events?': type('boolean'),
        'shared_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'signature_events?': type('boolean'),
        'state?': WebhookStateEnumSchema,
        'target?': type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'task_events?': type('boolean'),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'url?': type('string.url'),
        'version?': VersionEnumSchema,
      }),
    ),
  postWebhooksIdActive: oc
    .route({ method: 'POST', path: '/webhooks/{id}/active/', tags: ['webhooks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        activated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        disable_message: type('string'),
        disabled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'document_events?': type('boolean'),
        failure_count: type('number.integer'),
        'headers?': type({ '[string]': 'unknown' }),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'review_events?': type('boolean'),
        'shared_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'signature_events?': type('boolean'),
        state: WebhookStateEnumSchema,
        target: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'task_events?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'version?': VersionEnumSchema,
      }),
    ),
  postWebhooksIdInactive: oc
    .route({ method: 'POST', path: '/webhooks/{id}/inactive/', tags: ['webhooks'] })
    .input(
      type({
        id: type('string.uuid'),
        'format?': type("'json' | 'xlsx'"),
        account: type('string.url'),
        activated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        disable_message: type('string'),
        disabled_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'document_events?': type('boolean'),
        failure_count: type('number.integer'),
        'headers?': type({ '[string]': 'unknown' }),
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
        'notification_emails?': type(
          type('string.email').narrow(
            (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
          ),
        ).array(),
        'review_events?': type('boolean'),
        'shared_secret?': type('string').narrow(
          (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
        ),
        'signature_events?': type('boolean'),
        state: WebhookStateEnumSchema,
        target: type('string.url').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
        'task_events?': type('boolean'),
        updated_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        url: type('string.url'),
        'version?': VersionEnumSchema,
      }),
    ),
  getWorkerFeatures: oc
    .route({ method: 'GET', path: '/worker_features/', tags: ['worker_features'] })
    .input(
      type({
        'account?': type('string.uuid'),
        'account__in?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'state?': type("'unknown' | 'stopped' | 'moving'"),
        'time__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'time__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'time__gt?': type('string'),
        'time__gt_or_isnull?': type('string'),
        'time__gte?': type('string'),
        'time__gte_or_isnull?': type('string'),
        'time__lt?': type('string'),
        'time__lt_or_isnull?': type('string'),
        'time__lte?': type('string'),
        'time__lte_or_isnull?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
        'user?': type('string.uuid'),
        'user__in?': type('string'),
      }),
    ),
  getWorkerFeaturesUserId: oc
    .route({ method: 'GET', path: '/worker_features/{user_id}/', tags: ['worker_features'] })
    .input(type({ user_id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
  getWorkerTracks: oc
    .route({ method: 'GET', path: '/worker_tracks/', tags: ['worker_tracks'] })
    .input(
      type({
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'end_time__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_time__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'end_time__gt?': type('string'),
        'end_time__gt_or_isnull?': type('string'),
        'end_time__gte?': type('string'),
        'end_time__gte_or_isnull?': type('string'),
        'end_time__lt?': type('string'),
        'end_time__lt_or_isnull?': type('string'),
        'end_time__lte?': type('string'),
        'end_time__lte_or_isnull?': type('string'),
        'format?': type("'json' | 'xlsx'"),
        'start_time__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start_time__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'start_time__gt?': type('string'),
        'start_time__gt_or_isnull?': type('string'),
        'start_time__gte?': type('string'),
        'start_time__gte_or_isnull?': type('string'),
        'start_time__lt?': type('string'),
        'start_time__lt_or_isnull?': type('string'),
        'start_time__lte?': type('string'),
        'start_time__lte_or_isnull?': type('string'),
        'updated_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'updated_at__gt?': type('string'),
        'updated_at__gt_or_isnull?': type('string'),
        'updated_at__gte?': type('string'),
        'updated_at__gte_or_isnull?': type('string'),
        'updated_at__lt?': type('string'),
        'updated_at__lt_or_isnull?': type('string'),
        'updated_at__lte?': type('string'),
        'updated_at__lte_or_isnull?': type('string'),
      }),
    ),
  getWorkingState: oc
    .route({ method: 'GET', path: '/working_state/', tags: ['working_state'] })
    .input(
      type({
        'account?': type('string'),
        'account_role?': type('string'),
        'created_at__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'created_at__gt?': type('string'),
        'created_at__gt_or_isnull?': type('string'),
        'created_at__gte?': type('string'),
        'created_at__gte_or_isnull?': type('string'),
        'created_at__lt?': type('string'),
        'created_at__lt_or_isnull?': type('string'),
        'created_at__lte?': type('string'),
        'created_at__lte_or_isnull?': type('string'),
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': type("'json' | 'xlsx'"),
        'mode?': type("'online' | 'offline'"),
        'ordering?': type('string'),
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type("'on_duty' | 'off_duty'"),
        'timestamp__date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp__date_or_isnull?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'timestamp__gt?': type('string'),
        'timestamp__gt_or_isnull?': type('string'),
        'timestamp__gte?': type('string'),
        'timestamp__gte_or_isnull?': type('string'),
        'timestamp__lt?': type('string'),
        'timestamp__lt_or_isnull?': type('string'),
        'timestamp__lte?': type('string'),
        'timestamp__lte_or_isnull?': type('string'),
        'user?': type('string'),
      }),
    ),
  postWorkingState: oc
    .route({ method: 'POST', path: '/working_state/', tags: ['working_state'], successStatus: 201 })
    .input(
      type({
        'format?': type("'json' | 'xlsx'"),
        'account?': type('string.url'),
        'account_role?': type('string.url'),
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'mode?': ModeEnumSchema,
        status: StatusEnumSchema,
        'timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'user?': type('string.url'),
      }),
    ),
  getWorkingStateId: oc
    .route({ method: 'GET', path: '/working_state/{id}/', tags: ['working_state'] })
    .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") })),
}
