import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  NestedTagSchema,
  WirelessLANGroupSchema,
  WirelessLANSchema,
  WirelessLinkSchema,
  WritableWirelessLANGroupSchema,
  WritableWirelessLANSchema,
  WritableWirelessLinkSchema,
} from '../components'

export const getWirelessWirelessLanGroups = os
  .route({ method: 'GET', path: '/wireless/wireless-lan-groups/', tags: ['wireless'] })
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
      'parent_id__n?': type('string'),
      'parent__n?': type('string'),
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
      results: type(WirelessLANGroupSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessWirelessLanGroups = os
  .route({
    method: 'POST',
    path: '/wireless/wireless-lan-groups/',
    tags: ['wireless'],
    successStatus: 201,
  })
  .input(WritableWirelessLANGroupSchema)
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLanGroups = os
  .route({ method: 'PUT', path: '/wireless/wireless-lan-groups/', tags: ['wireless'] })
  .input(WritableWirelessLANGroupSchema)
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessWirelessLanGroups = os
  .route({
    method: 'DELETE',
    path: '/wireless/wireless-lan-groups/',
    tags: ['wireless'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessWirelessLanGroups = os
  .route({ method: 'PATCH', path: '/wireless/wireless-lan-groups/', tags: ['wireless'] })
  .input(WritableWirelessLANGroupSchema)
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessWirelessLanGroupsId = os
  .route({ method: 'GET', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLanGroupsId = os
  .route({ method: 'PUT', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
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
      'parent?': type('number.integer | null'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'wirelesslan_count?': type('number.integer'),
    }),
  )
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessWirelessLanGroupsId = os
  .route({
    method: 'DELETE',
    path: '/wireless/wireless-lan-groups/{id}/',
    tags: ['wireless'],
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

export const patchWirelessWirelessLanGroupsId = os
  .route({ method: 'PATCH', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_depth?': type('number.integer'),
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
      'parent?': type('number.integer | null'),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
      'wirelesslan_count?': type('number.integer'),
    }),
  )
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessWirelessLans = os
  .route({ method: 'GET', path: '/wireless/wireless-lans/', tags: ['wireless'] })
  .input(
    type({
      'id?': type('string'),
      'ssid?': type('string'),
      'auth_psk?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'group_id?': type('string'),
      'group?': type('string'),
      'status?': type('string'),
      'vlan_id?': type('string'),
      'auth_type?': type('string'),
      'auth_cipher?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'ssid__n?': type('string'),
      'ssid__ic?': type('string'),
      'ssid__nic?': type('string'),
      'ssid__iew?': type('string'),
      'ssid__niew?': type('string'),
      'ssid__isw?': type('string'),
      'ssid__nisw?': type('string'),
      'ssid__ie?': type('string'),
      'ssid__nie?': type('string'),
      'ssid__empty?': type('string'),
      'auth_psk__n?': type('string'),
      'auth_psk__ic?': type('string'),
      'auth_psk__nic?': type('string'),
      'auth_psk__iew?': type('string'),
      'auth_psk__niew?': type('string'),
      'auth_psk__isw?': type('string'),
      'auth_psk__nisw?': type('string'),
      'auth_psk__ie?': type('string'),
      'auth_psk__nie?': type('string'),
      'auth_psk__empty?': type('string'),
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
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'group_id__n?': type('string'),
      'group__n?': type('string'),
      'status__n?': type('string'),
      'vlan_id__n?': type('string'),
      'auth_type__n?': type('string'),
      'auth_cipher__n?': type('string'),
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
      results: type(WirelessLANSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessWirelessLans = os
  .route({
    method: 'POST',
    path: '/wireless/wireless-lans/',
    tags: ['wireless'],
    successStatus: 201,
  })
  .input(WritableWirelessLANSchema)
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLans = os
  .route({ method: 'PUT', path: '/wireless/wireless-lans/', tags: ['wireless'] })
  .input(WritableWirelessLANSchema)
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessWirelessLans = os
  .route({
    method: 'DELETE',
    path: '/wireless/wireless-lans/',
    tags: ['wireless'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessWirelessLans = os
  .route({ method: 'PATCH', path: '/wireless/wireless-lans/', tags: ['wireless'] })
  .input(WritableWirelessLANSchema)
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessWirelessLansId = os
  .route({ method: 'GET', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLansId = os
  .route({ method: 'PUT', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'auth_cipher?': type("'auto' | 'tkip' | 'aes'"),
      'auth_psk?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'auth_type?': type("'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'"),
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
      'display?': type('string'),
      'group?': type('number.integer | null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      ssid: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'status?': type("'active' | 'reserved' | 'disabled' | 'deprecated'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vlan?': type('number.integer | null'),
    }),
  )
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessWirelessLansId = os
  .route({
    method: 'DELETE',
    path: '/wireless/wireless-lans/{id}/',
    tags: ['wireless'],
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

export const patchWirelessWirelessLansId = os
  .route({ method: 'PATCH', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'auth_cipher?': type("'auto' | 'tkip' | 'aes'"),
      'auth_psk?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'auth_type?': type("'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'"),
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
      'display?': type('string'),
      'group?': type('number.integer | null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      ssid: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      'status?': type("'active' | 'reserved' | 'disabled' | 'deprecated'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
      'vlan?': type('number.integer | null'),
    }),
  )
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessWirelessLinks = os
  .route({ method: 'GET', path: '/wireless/wireless-links/', tags: ['wireless'] })
  .input(
    type({
      'id?': type('string'),
      'ssid?': type('string'),
      'auth_psk?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'interface_a_id?': type('string'),
      'interface_b_id?': type('string'),
      'status?': type('string'),
      'auth_type?': type('string'),
      'auth_cipher?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'ssid__n?': type('string'),
      'ssid__ic?': type('string'),
      'ssid__nic?': type('string'),
      'ssid__iew?': type('string'),
      'ssid__niew?': type('string'),
      'ssid__isw?': type('string'),
      'ssid__nisw?': type('string'),
      'ssid__ie?': type('string'),
      'ssid__nie?': type('string'),
      'ssid__empty?': type('string'),
      'auth_psk__n?': type('string'),
      'auth_psk__ic?': type('string'),
      'auth_psk__nic?': type('string'),
      'auth_psk__iew?': type('string'),
      'auth_psk__niew?': type('string'),
      'auth_psk__isw?': type('string'),
      'auth_psk__nisw?': type('string'),
      'auth_psk__ie?': type('string'),
      'auth_psk__nie?': type('string'),
      'auth_psk__empty?': type('string'),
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
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'interface_a_id__n?': type('string'),
      'interface_a_id__lte?': type('string'),
      'interface_a_id__lt?': type('string'),
      'interface_a_id__gte?': type('string'),
      'interface_a_id__gt?': type('string'),
      'interface_b_id__n?': type('string'),
      'interface_b_id__lte?': type('string'),
      'interface_b_id__lt?': type('string'),
      'interface_b_id__gte?': type('string'),
      'interface_b_id__gt?': type('string'),
      'status__n?': type('string'),
      'auth_type__n?': type('string'),
      'auth_cipher__n?': type('string'),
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
      results: type(WirelessLinkSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWirelessWirelessLinks = os
  .route({
    method: 'POST',
    path: '/wireless/wireless-links/',
    tags: ['wireless'],
    successStatus: 201,
  })
  .input(WritableWirelessLinkSchema)
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLinks = os
  .route({ method: 'PUT', path: '/wireless/wireless-links/', tags: ['wireless'] })
  .input(WritableWirelessLinkSchema)
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessWirelessLinks = os
  .route({
    method: 'DELETE',
    path: '/wireless/wireless-links/',
    tags: ['wireless'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessWirelessLinks = os
  .route({ method: 'PATCH', path: '/wireless/wireless-links/', tags: ['wireless'] })
  .input(WritableWirelessLinkSchema)
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessWirelessLinksId = os
  .route({ method: 'GET', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLinksId = os
  .route({ method: 'PUT', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'auth_cipher?': type("'auto' | 'tkip' | 'aes'"),
      'auth_psk?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'auth_type?': type("'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'"),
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
      'display?': type('string'),
      interface_a: type('number.integer'),
      interface_b: type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'ssid?': type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      'status?': type("'connected' | 'planned' | 'decommissioning'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWirelessWirelessLinksId = os
  .route({
    method: 'DELETE',
    path: '/wireless/wireless-links/{id}/',
    tags: ['wireless'],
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

export const patchWirelessWirelessLinksId = os
  .route({ method: 'PATCH', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'auth_cipher?': type("'auto' | 'tkip' | 'aes'"),
      'auth_psk?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'auth_type?': type("'open' | 'wep' | 'wpa-personal' | 'wpa-enterprise'"),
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
      'display?': type('string'),
      interface_a: type('number.integer'),
      interface_b: type('number.integer'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'ssid?': type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      'status?': type("'connected' | 'planned' | 'decommissioning'"),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'url?': type('string.url'),
    }),
  )
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
