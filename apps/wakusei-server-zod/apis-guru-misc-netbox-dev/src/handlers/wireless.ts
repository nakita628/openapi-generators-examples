import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      parent_id: z.string().exactOptional(),
      parent: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      name__n: z.string().exactOptional(),
      name__ic: z.string().exactOptional(),
      name__nic: z.string().exactOptional(),
      name__iew: z.string().exactOptional(),
      name__niew: z.string().exactOptional(),
      name__isw: z.string().exactOptional(),
      name__nisw: z.string().exactOptional(),
      name__ie: z.string().exactOptional(),
      name__nie: z.string().exactOptional(),
      name__empty: z.string().exactOptional(),
      slug__n: z.string().exactOptional(),
      slug__ic: z.string().exactOptional(),
      slug__nic: z.string().exactOptional(),
      slug__iew: z.string().exactOptional(),
      slug__niew: z.string().exactOptional(),
      slug__isw: z.string().exactOptional(),
      slug__nisw: z.string().exactOptional(),
      slug__ie: z.string().exactOptional(),
      slug__nie: z.string().exactOptional(),
      slug__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      parent_id__n: z.string().exactOptional(),
      parent__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(WirelessLANGroupSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLanGroupsId = os
  .route({ method: 'PUT', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parent: z.int().nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      wirelesslan_count: z.int().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessWirelessLanGroupsId = os
  .route({ method: 'PATCH', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      name: z.string().min(1).max(100),
      parent: z.int().nullable().exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(100),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      wirelesslan_count: z.int().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessWirelessLans = os
  .route({ method: 'GET', path: '/wireless/wireless-lans/', tags: ['wireless'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      ssid: z.string().exactOptional(),
      auth_psk: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      group_id: z.string().exactOptional(),
      group: z.string().exactOptional(),
      status: z.string().exactOptional(),
      vlan_id: z.string().exactOptional(),
      auth_type: z.string().exactOptional(),
      auth_cipher: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      ssid__n: z.string().exactOptional(),
      ssid__ic: z.string().exactOptional(),
      ssid__nic: z.string().exactOptional(),
      ssid__iew: z.string().exactOptional(),
      ssid__niew: z.string().exactOptional(),
      ssid__isw: z.string().exactOptional(),
      ssid__nisw: z.string().exactOptional(),
      ssid__ie: z.string().exactOptional(),
      ssid__nie: z.string().exactOptional(),
      ssid__empty: z.string().exactOptional(),
      auth_psk__n: z.string().exactOptional(),
      auth_psk__ic: z.string().exactOptional(),
      auth_psk__nic: z.string().exactOptional(),
      auth_psk__iew: z.string().exactOptional(),
      auth_psk__niew: z.string().exactOptional(),
      auth_psk__isw: z.string().exactOptional(),
      auth_psk__nisw: z.string().exactOptional(),
      auth_psk__ie: z.string().exactOptional(),
      auth_psk__nie: z.string().exactOptional(),
      auth_psk__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      group_id__n: z.string().exactOptional(),
      group__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      vlan_id__n: z.string().exactOptional(),
      auth_type__n: z.string().exactOptional(),
      auth_cipher__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(WirelessLANSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLansId = os
  .route({ method: 'PUT', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
      auth_psk: z.string().max(64).exactOptional(),
      auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      ssid: z.string().min(1).max(32),
      status: z.enum(['active', 'reserved', 'disabled', 'deprecated']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vlan: z.int().nullable().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessWirelessLansId = os
  .route({ method: 'PATCH', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
      auth_psk: z.string().max(64).exactOptional(),
      auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      group: z.int().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      ssid: z.string().min(1).max(32),
      status: z.enum(['active', 'reserved', 'disabled', 'deprecated']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      vlan: z.int().nullable().exactOptional(),
    }),
  )
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessWirelessLinks = os
  .route({ method: 'GET', path: '/wireless/wireless-links/', tags: ['wireless'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      ssid: z.string().exactOptional(),
      auth_psk: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      interface_a_id: z.string().exactOptional(),
      interface_b_id: z.string().exactOptional(),
      status: z.string().exactOptional(),
      auth_type: z.string().exactOptional(),
      auth_cipher: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      ssid__n: z.string().exactOptional(),
      ssid__ic: z.string().exactOptional(),
      ssid__nic: z.string().exactOptional(),
      ssid__iew: z.string().exactOptional(),
      ssid__niew: z.string().exactOptional(),
      ssid__isw: z.string().exactOptional(),
      ssid__nisw: z.string().exactOptional(),
      ssid__ie: z.string().exactOptional(),
      ssid__nie: z.string().exactOptional(),
      ssid__empty: z.string().exactOptional(),
      auth_psk__n: z.string().exactOptional(),
      auth_psk__ic: z.string().exactOptional(),
      auth_psk__nic: z.string().exactOptional(),
      auth_psk__iew: z.string().exactOptional(),
      auth_psk__niew: z.string().exactOptional(),
      auth_psk__isw: z.string().exactOptional(),
      auth_psk__nisw: z.string().exactOptional(),
      auth_psk__ie: z.string().exactOptional(),
      auth_psk__nie: z.string().exactOptional(),
      auth_psk__empty: z.string().exactOptional(),
      description__n: z.string().exactOptional(),
      description__ic: z.string().exactOptional(),
      description__nic: z.string().exactOptional(),
      description__iew: z.string().exactOptional(),
      description__niew: z.string().exactOptional(),
      description__isw: z.string().exactOptional(),
      description__nisw: z.string().exactOptional(),
      description__ie: z.string().exactOptional(),
      description__nie: z.string().exactOptional(),
      description__empty: z.string().exactOptional(),
      created__n: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      created__lt: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__gt: z.string().exactOptional(),
      last_updated__n: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      last_updated__lt: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__gt: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      interface_a_id__n: z.string().exactOptional(),
      interface_a_id__lte: z.string().exactOptional(),
      interface_a_id__lt: z.string().exactOptional(),
      interface_a_id__gte: z.string().exactOptional(),
      interface_a_id__gt: z.string().exactOptional(),
      interface_b_id__n: z.string().exactOptional(),
      interface_b_id__lte: z.string().exactOptional(),
      interface_b_id__lt: z.string().exactOptional(),
      interface_b_id__gte: z.string().exactOptional(),
      interface_b_id__gt: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      auth_type__n: z.string().exactOptional(),
      auth_cipher__n: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z.int(),
      next: z.url().nullable().exactOptional(),
      previous: z.url().nullable().exactOptional(),
      results: z.array(WirelessLinkSchema),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLinksId = os
  .route({ method: 'PUT', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
      auth_psk: z.string().max(64).exactOptional(),
      auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      interface_a: z.int(),
      interface_b: z.int(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      ssid: z.string().max(32).exactOptional(),
      status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessWirelessLinksId = os
  .route({ method: 'PATCH', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
      auth_psk: z.string().max(64).exactOptional(),
      auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      interface_a: z.int(),
      interface_b: z.int(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      ssid: z.string().max(32).exactOptional(),
      status: z.enum(['connected', 'planned', 'decommissioning']).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
