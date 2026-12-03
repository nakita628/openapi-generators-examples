import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccountRoleStateEnumSchema,
  NestedAddressSchema,
  VehicleProfileEnumSchema,
} from '../components'

export const getAccountRoles = os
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
      'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountRoles = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountRolesId = os
  .route({ method: 'GET', path: '/account_roles/{id}/', tags: ['account_roles'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountRolesId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountRolesId = os
  .route({
    method: 'DELETE',
    path: '/account_roles/{id}/',
    tags: ['account_roles'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccountRolesId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountRolesIdActivate = os
  .route({ method: 'POST', path: '/account_roles/{id}/activate/', tags: ['account_roles'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xml'"),
      token: type('string.uuid'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountRolesIdNotify = os
  .route({ method: 'POST', path: '/account_roles/{id}/notify/', tags: ['account_roles'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountRolesIdToken = os
  .route({ method: 'GET', path: '/account_roles/{id}/token/', tags: ['account_roles'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xml'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
