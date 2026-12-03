import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  TenantGroupSchema,
  TenantSchema,
  WritableTenantGroupSchema,
  WritableTenantSchema,
} from '../components'

export const getTenancyTenantGroups = os
  .route({
    method: 'GET',
    path: '/tenancy/tenant-groups/',
    tags: ['tenancy'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'q?': type('string'),
      'parent_id?': type('string'),
      'parent?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'parent_id__n?': type('string'),
      'parent__n?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(TenantGroupSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyTenantGroups = os
  .route({ method: 'POST', path: '/tenancy/tenant-groups/', tags: ['tenancy'], successStatus: 201 })
  .input(WritableTenantGroupSchema)
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenantGroupsId = os
  .route({
    method: 'GET',
    path: '/tenancy/tenant-groups/{id}/',
    tags: ['tenancy'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenantGroupsId = os
  .route({ method: 'PUT', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'parent?': type('number.integer | null'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tenant_count?': type('number.integer'),
    }),
  )
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyTenantGroupsId = os
  .route({
    method: 'DELETE',
    path: '/tenancy/tenant-groups/{id}/',
    tags: ['tenancy'],
    successStatus: 204,
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenancyTenantGroupsId = os
  .route({ method: 'PATCH', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'parent?': type('number.integer | null'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tenant_count?': type('number.integer'),
    }),
  )
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenants = os
  .route({
    method: 'GET',
    path: '/tenancy/tenants/',
    tags: ['tenancy'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
      'tag?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'tag__n?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(TenantSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyTenants = os
  .route({ method: 'POST', path: '/tenancy/tenants/', tags: ['tenancy'], successStatus: 201 })
  .input(WritableTenantSchema)
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenantsId = os
  .route({
    method: 'GET',
    path: '/tenancy/tenants/{id}/',
    tags: ['tenancy'],
    description: 'Call to super to allow for caching',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenantsId = os
  .route({ method: 'PUT', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'circuit_count?': type('number.integer'),
      'cluster_count?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'group?': type('number.integer | null'),
      'ipaddress_count?': type('number.integer'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
      'prefix_count?': type('number.integer'),
      'rack_count?': type('number.integer'),
      'site_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'virtualmachine_count?': type('number.integer'),
      'vlan_count?': type('number.integer'),
      'vrf_count?': type('number.integer'),
    }),
  )
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyTenantsId = os
  .route({
    method: 'DELETE',
    path: '/tenancy/tenants/{id}/',
    tags: ['tenancy'],
    successStatus: 204,
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenancyTenantsId = os
  .route({ method: 'PATCH', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'circuit_count?': type('number.integer'),
      'cluster_count?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'group?': type('number.integer | null'),
      'ipaddress_count?': type('number.integer'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters')),
      'prefix_count?': type('number.integer'),
      'rack_count?': type('number.integer'),
      'site_count?': type('number.integer'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'virtualmachine_count?': type('number.integer'),
      'vlan_count?': type('number.integer'),
      'vrf_count?': type('number.integer'),
    }),
  )
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
