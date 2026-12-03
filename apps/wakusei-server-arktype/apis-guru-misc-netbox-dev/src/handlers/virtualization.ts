import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ClusterGroupSchema,
  ClusterSchema,
  ClusterTypeSchema,
  NestedTagSchema,
  VMInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
  WritableClusterSchema,
  WritableVMInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
} from '../components'

export const getVirtualizationClusterGroups = os
  .route({ method: 'GET', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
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
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'ordering?': type('string'),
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
      results: type(ClusterGroupSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationClusterGroups = os
  .route({
    method: 'POST',
    path: '/virtualization/cluster-groups/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(ClusterGroupSchema)
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterGroups = os
  .route({ method: 'PUT', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
  .input(ClusterGroupSchema)
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterGroups = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-groups/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationClusterGroups = os
  .route({ method: 'PATCH', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
  .input(ClusterGroupSchema)
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterGroupsId = os
  .route({ method: 'GET', path: '/virtualization/cluster-groups/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterGroupsId = os
  .route({ method: 'PUT', path: '/virtualization/cluster-groups/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cluster_count?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterGroupsId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-groups/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationClusterGroupsId = os
  .route({
    method: 'PATCH',
    path: '/virtualization/cluster-groups/{id}/',
    tags: ['virtualization'],
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cluster_count?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterTypes = os
  .route({ method: 'GET', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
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
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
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
      results: type(ClusterTypeSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationClusterTypes = os
  .route({
    method: 'POST',
    path: '/virtualization/cluster-types/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(ClusterTypeSchema)
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterTypes = os
  .route({ method: 'PUT', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
  .input(ClusterTypeSchema)
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterTypes = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-types/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationClusterTypes = os
  .route({ method: 'PATCH', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
  .input(ClusterTypeSchema)
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterTypesId = os
  .route({ method: 'GET', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterTypesId = os
  .route({ method: 'PUT', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cluster_count?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterTypesId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-types/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationClusterTypesId = os
  .route({ method: 'PATCH', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cluster_count?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusters = os
  .route({ method: 'GET', path: '/virtualization/clusters/', tags: ['virtualization'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
      'type_id?': type('string'),
      'type?': type('string'),
      'status?': type('string'),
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
      'name__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'type_id__n?': type('string'),
      'type__n?': type('string'),
      'status__n?': type('string'),
      'ordering?': type('string'),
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
      results: type(ClusterSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationClusters = os
  .route({
    method: 'POST',
    path: '/virtualization/clusters/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(WritableClusterSchema)
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusters = os
  .route({ method: 'PUT', path: '/virtualization/clusters/', tags: ['virtualization'] })
  .input(WritableClusterSchema)
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusters = os
  .route({
    method: 'DELETE',
    path: '/virtualization/clusters/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationClusters = os
  .route({ method: 'PATCH', path: '/virtualization/clusters/', tags: ['virtualization'] })
  .input(WritableClusterSchema)
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClustersId = os
  .route({ method: 'GET', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClustersId = os
  .route({ method: 'PUT', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'group?': type('number.integer | null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'site?': type('number.integer | null'),
      'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'offline'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      type: type('number.integer'),
      'url?': type('string.url'),
      'virtualmachine_count?': type('number.integer'),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClustersId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/clusters/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationClustersId = os
  .route({ method: 'PATCH', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device_count?': type('number.integer'),
      'display?': type('string'),
      'group?': type('number.integer | null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'site?': type('number.integer | null'),
      'status?': type("'planned' | 'staging' | 'active' | 'decommissioning' | 'offline'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      type: type('number.integer'),
      'url?': type('string.url'),
      'virtualmachine_count?': type('number.integer'),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationInterfaces = os
  .route({ method: 'GET', path: '/virtualization/interfaces/', tags: ['virtualization'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'enabled?': type('string'),
      'mtu?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'cluster_id?': type('string'),
      'cluster?': type('string'),
      'virtual_machine_id?': type('string'),
      'virtual_machine?': type('string'),
      'parent_id?': type('string'),
      'bridge_id?': type('string'),
      'mac_address?': type('string'),
      'vrf_id?': type('string'),
      'vrf?': type('string'),
      'l2vpn_id?': type('string'),
      'l2vpn?': type('string'),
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
      'name__empty?': type('string'),
      'mtu__n?': type('string'),
      'mtu__lte?': type('string'),
      'mtu__lt?': type('string'),
      'mtu__gte?': type('string'),
      'mtu__gt?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'cluster_id__n?': type('string'),
      'cluster__n?': type('string'),
      'virtual_machine_id__n?': type('string'),
      'virtual_machine__n?': type('string'),
      'parent_id__n?': type('string'),
      'bridge_id__n?': type('string'),
      'mac_address__n?': type('string'),
      'mac_address__ic?': type('string'),
      'mac_address__nic?': type('string'),
      'mac_address__iew?': type('string'),
      'mac_address__niew?': type('string'),
      'mac_address__isw?': type('string'),
      'mac_address__nisw?': type('string'),
      'mac_address__ie?': type('string'),
      'mac_address__nie?': type('string'),
      'vrf_id__n?': type('string'),
      'vrf__n?': type('string'),
      'l2vpn_id__n?': type('string'),
      'l2vpn__n?': type('string'),
      'ordering?': type('string'),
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
      results: type(VMInterfaceSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationInterfaces = os
  .route({
    method: 'POST',
    path: '/virtualization/interfaces/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(WritableVMInterfaceSchema)
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationInterfaces = os
  .route({ method: 'PUT', path: '/virtualization/interfaces/', tags: ['virtualization'] })
  .input(WritableVMInterfaceSchema)
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationInterfaces = os
  .route({
    method: 'DELETE',
    path: '/virtualization/interfaces/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationInterfaces = os
  .route({ method: 'PATCH', path: '/virtualization/interfaces/', tags: ['virtualization'] })
  .input(WritableVMInterfaceSchema)
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationInterfacesId = os
  .route({ method: 'GET', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationInterfacesId = os
  .route({ method: 'PUT', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bridge?': type('number.integer | null'),
      'count_fhrp_groups?': type('number.integer'),
      'count_ipaddresses?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'l2vpn_termination?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'mac_address?': type('string | null'),
      'mode?': type("'access' | 'tagged' | 'tagged-all'"),
      'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'parent?': type('number.integer | null'),
      'tagged_vlans?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(NestedTagSchema).array(),
      'untagged_vlan?': type('number.integer | null'),
      'url?': type('string.url'),
      virtual_machine: type('number.integer'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationInterfacesId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/interfaces/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationInterfacesId = os
  .route({ method: 'PATCH', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'bridge?': type('number.integer | null'),
      'count_fhrp_groups?': type('number.integer'),
      'count_ipaddresses?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'enabled?': type('boolean'),
      'l2vpn_termination?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'mac_address?': type('string | null'),
      'mode?': type("'access' | 'tagged' | 'tagged-all'"),
      'mtu?': type('number.integer >= 1 & number.integer <= 65536 | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'parent?': type('number.integer | null'),
      'tagged_vlans?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'tags?': type(NestedTagSchema).array(),
      'untagged_vlan?': type('number.integer | null'),
      'url?': type('string.url'),
      virtual_machine: type('number.integer'),
      'vrf?': type('number.integer | null'),
    }),
  )
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationVirtualMachines = os
  .route({ method: 'GET', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
  .input(
    type({
      'id?': type('string'),
      'cluster?': type('string'),
      'vcpus?': type('string'),
      'memory?': type('string'),
      'disk?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'local_context_data?': type('string'),
      'status?': type('string'),
      'cluster_group_id?': type('string'),
      'cluster_group?': type('string'),
      'cluster_type_id?': type('string'),
      'cluster_type?': type('string'),
      'cluster_id?': type('string'),
      'device_id?': type('string'),
      'device?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'name?': type('string'),
      'role_id?': type('string'),
      'role?': type('string'),
      'platform_id?': type('string'),
      'platform?': type('string'),
      'mac_address?': type('string'),
      'has_primary_ip?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'cluster__n?': type('string'),
      'vcpus__n?': type('string'),
      'vcpus__lte?': type('string'),
      'vcpus__lt?': type('string'),
      'vcpus__gte?': type('string'),
      'vcpus__gt?': type('string'),
      'memory__n?': type('string'),
      'memory__lte?': type('string'),
      'memory__lt?': type('string'),
      'memory__gte?': type('string'),
      'memory__gt?': type('string'),
      'disk__n?': type('string'),
      'disk__lte?': type('string'),
      'disk__lt?': type('string'),
      'disk__gte?': type('string'),
      'disk__gt?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'status__n?': type('string'),
      'cluster_group_id__n?': type('string'),
      'cluster_group__n?': type('string'),
      'cluster_type_id__n?': type('string'),
      'cluster_type__n?': type('string'),
      'cluster_id__n?': type('string'),
      'device_id__n?': type('string'),
      'device__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'role_id__n?': type('string'),
      'role__n?': type('string'),
      'platform_id__n?': type('string'),
      'platform__n?': type('string'),
      'mac_address__n?': type('string'),
      'mac_address__ic?': type('string'),
      'mac_address__nic?': type('string'),
      'mac_address__iew?': type('string'),
      'mac_address__niew?': type('string'),
      'mac_address__isw?': type('string'),
      'mac_address__nisw?': type('string'),
      'mac_address__ie?': type('string'),
      'mac_address__nie?': type('string'),
      'ordering?': type('string'),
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
      results: type(VirtualMachineWithConfigContextSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationVirtualMachines = os
  .route({
    method: 'POST',
    path: '/virtualization/virtual-machines/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(WritableVirtualMachineWithConfigContextSchema)
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationVirtualMachines = os
  .route({ method: 'PUT', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
  .input(WritableVirtualMachineWithConfigContextSchema)
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationVirtualMachines = os
  .route({
    method: 'DELETE',
    path: '/virtualization/virtual-machines/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationVirtualMachines = os
  .route({ method: 'PATCH', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
  .input(WritableVirtualMachineWithConfigContextSchema)
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationVirtualMachinesId = os
  .route({
    method: 'GET',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationVirtualMachinesId = os
  .route({
    method: 'PUT',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cluster?': type('number.integer | null'),
      'comments?': type('string'),
      'config_context?': type({}),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device?': type('number.integer | null'),
      'disk?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'local_context_data?': type(type({})).or('null'),
      'memory?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'platform?': type('number.integer | null'),
      'primary_ip?': type('string'),
      'primary_ip4?': type('number.integer | null'),
      'primary_ip6?': type('number.integer | null'),
      'role?': type('number.integer | null'),
      'site?': type('number.integer | null'),
      'status?': type("'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vcpus?': type('number >= 0.01 | null'),
    }),
  )
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationVirtualMachinesId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationVirtualMachinesId = os
  .route({
    method: 'PATCH',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cluster?': type('number.integer | null'),
      'comments?': type('string'),
      'config_context?': type({}),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'device?': type('number.integer | null'),
      'disk?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'local_context_data?': type(type({})).or('null'),
      'memory?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      'platform?': type('number.integer | null'),
      'primary_ip?': type('string'),
      'primary_ip4?': type('number.integer | null'),
      'primary_ip6?': type('number.integer | null'),
      'role?': type('number.integer | null'),
      'site?': type('number.integer | null'),
      'status?': type("'offline' | 'active' | 'planned' | 'staged' | 'failed' | 'decommissioning'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vcpus?': type('number >= 0.01 | null'),
    }),
  )
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
