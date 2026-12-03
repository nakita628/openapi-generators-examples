import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      slug: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      parent: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      name__n: v.optional(v.string()),
      name__ic: v.optional(v.string()),
      name__nic: v.optional(v.string()),
      name__iew: v.optional(v.string()),
      name__niew: v.optional(v.string()),
      name__isw: v.optional(v.string()),
      name__nisw: v.optional(v.string()),
      name__ie: v.optional(v.string()),
      name__nie: v.optional(v.string()),
      name__empty: v.optional(v.string()),
      slug__n: v.optional(v.string()),
      slug__ic: v.optional(v.string()),
      slug__nic: v.optional(v.string()),
      slug__iew: v.optional(v.string()),
      slug__niew: v.optional(v.string()),
      slug__isw: v.optional(v.string()),
      slug__nisw: v.optional(v.string()),
      slug__ie: v.optional(v.string()),
      slug__nie: v.optional(v.string()),
      slug__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      parent__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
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
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(WirelessLANGroupSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLanGroupsId = os
  .route({ method: 'PUT', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      wirelesslan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessWirelessLanGroupsId = os
  .route({ method: 'PATCH', path: '/wireless/wireless-lan-groups/{id}/', tags: ['wireless'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      _depth: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true }))),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      wirelesslan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(WirelessLANGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessWirelessLans = os
  .route({ method: 'GET', path: '/wireless/wireless-lans/', tags: ['wireless'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      ssid: v.optional(v.string()),
      auth_psk: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
      status: v.optional(v.string()),
      vlan_id: v.optional(v.string()),
      auth_type: v.optional(v.string()),
      auth_cipher: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      ssid__n: v.optional(v.string()),
      ssid__ic: v.optional(v.string()),
      ssid__nic: v.optional(v.string()),
      ssid__iew: v.optional(v.string()),
      ssid__niew: v.optional(v.string()),
      ssid__isw: v.optional(v.string()),
      ssid__nisw: v.optional(v.string()),
      ssid__ie: v.optional(v.string()),
      ssid__nie: v.optional(v.string()),
      ssid__empty: v.optional(v.string()),
      auth_psk__n: v.optional(v.string()),
      auth_psk__ic: v.optional(v.string()),
      auth_psk__nic: v.optional(v.string()),
      auth_psk__iew: v.optional(v.string()),
      auth_psk__niew: v.optional(v.string()),
      auth_psk__isw: v.optional(v.string()),
      auth_psk__nisw: v.optional(v.string()),
      auth_psk__ie: v.optional(v.string()),
      auth_psk__nie: v.optional(v.string()),
      auth_psk__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      vlan_id__n: v.optional(v.string()),
      auth_type__n: v.optional(v.string()),
      auth_cipher__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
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
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(WirelessLANSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLansId = os
  .route({ method: 'PUT', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_cipher: v.optional(v.picklist(['auto', 'tkip', 'aes'])),
      auth_psk: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      auth_type: v.optional(v.picklist(['open', 'wep', 'wpa-personal', 'wpa-enterprise'])),
      comments: v.optional(v.string()),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      ssid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      status: v.optional(v.picklist(['active', 'reserved', 'disabled', 'deprecated'])),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessWirelessLansId = os
  .route({ method: 'PATCH', path: '/wireless/wireless-lans/{id}/', tags: ['wireless'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_cipher: v.optional(v.picklist(['auto', 'tkip', 'aes'])),
      auth_psk: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      auth_type: v.optional(v.picklist(['open', 'wep', 'wpa-personal', 'wpa-enterprise'])),
      comments: v.optional(v.string()),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      ssid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
      status: v.optional(v.picklist(['active', 'reserved', 'disabled', 'deprecated'])),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(WirelessLANSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWirelessWirelessLinks = os
  .route({ method: 'GET', path: '/wireless/wireless-links/', tags: ['wireless'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      ssid: v.optional(v.string()),
      auth_psk: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      interface_a_id: v.optional(v.string()),
      interface_b_id: v.optional(v.string()),
      status: v.optional(v.string()),
      auth_type: v.optional(v.string()),
      auth_cipher: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      ssid__n: v.optional(v.string()),
      ssid__ic: v.optional(v.string()),
      ssid__nic: v.optional(v.string()),
      ssid__iew: v.optional(v.string()),
      ssid__niew: v.optional(v.string()),
      ssid__isw: v.optional(v.string()),
      ssid__nisw: v.optional(v.string()),
      ssid__ie: v.optional(v.string()),
      ssid__nie: v.optional(v.string()),
      ssid__empty: v.optional(v.string()),
      auth_psk__n: v.optional(v.string()),
      auth_psk__ic: v.optional(v.string()),
      auth_psk__nic: v.optional(v.string()),
      auth_psk__iew: v.optional(v.string()),
      auth_psk__niew: v.optional(v.string()),
      auth_psk__isw: v.optional(v.string()),
      auth_psk__nisw: v.optional(v.string()),
      auth_psk__ie: v.optional(v.string()),
      auth_psk__nie: v.optional(v.string()),
      auth_psk__empty: v.optional(v.string()),
      description__n: v.optional(v.string()),
      description__ic: v.optional(v.string()),
      description__nic: v.optional(v.string()),
      description__iew: v.optional(v.string()),
      description__niew: v.optional(v.string()),
      description__isw: v.optional(v.string()),
      description__nisw: v.optional(v.string()),
      description__ie: v.optional(v.string()),
      description__nie: v.optional(v.string()),
      description__empty: v.optional(v.string()),
      created__n: v.optional(v.string()),
      created__lte: v.optional(v.string()),
      created__lt: v.optional(v.string()),
      created__gte: v.optional(v.string()),
      created__gt: v.optional(v.string()),
      last_updated__n: v.optional(v.string()),
      last_updated__lte: v.optional(v.string()),
      last_updated__lt: v.optional(v.string()),
      last_updated__gte: v.optional(v.string()),
      last_updated__gt: v.optional(v.string()),
      tag__n: v.optional(v.string()),
      tenant_group_id__n: v.optional(v.string()),
      tenant_group__n: v.optional(v.string()),
      tenant_id__n: v.optional(v.string()),
      tenant__n: v.optional(v.string()),
      interface_a_id__n: v.optional(v.string()),
      interface_a_id__lte: v.optional(v.string()),
      interface_a_id__lt: v.optional(v.string()),
      interface_a_id__gte: v.optional(v.string()),
      interface_a_id__gt: v.optional(v.string()),
      interface_b_id__n: v.optional(v.string()),
      interface_b_id__lte: v.optional(v.string()),
      interface_b_id__lt: v.optional(v.string()),
      interface_b_id__gte: v.optional(v.string()),
      interface_b_id__gt: v.optional(v.string()),
      status__n: v.optional(v.string()),
      auth_type__n: v.optional(v.string()),
      auth_cipher__n: v.optional(v.string()),
      ordering: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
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
  )
  .output(
    v.object({
      count: v.pipe(v.number(), v.integer()),
      next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
      results: v.array(WirelessLinkSchema),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWirelessWirelessLinksId = os
  .route({ method: 'PUT', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_cipher: v.optional(v.picklist(['auto', 'tkip', 'aes'])),
      auth_psk: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      auth_type: v.optional(v.picklist(['open', 'wep', 'wpa-personal', 'wpa-enterprise'])),
      comments: v.optional(v.string()),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      interface_a: v.pipe(v.number(), v.integer()),
      interface_b: v.pipe(v.number(), v.integer()),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      ssid: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
      status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWirelessWirelessLinksId = os
  .route({ method: 'PATCH', path: '/wireless/wireless-links/{id}/', tags: ['wireless'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      auth_cipher: v.optional(v.picklist(['auto', 'tkip', 'aes'])),
      auth_psk: v.optional(v.pipe(v.string(), v.maxCodePoints(64))),
      auth_type: v.optional(v.picklist(['open', 'wep', 'wpa-personal', 'wpa-enterprise'])),
      comments: v.optional(v.string()),
      created: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      custom_fields: v.optional(v.optional(v.object({}), {})),
      description: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      interface_a: v.pipe(v.number(), v.integer()),
      interface_b: v.pipe(v.number(), v.integer()),
      last_updated: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      ssid: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
      status: v.optional(v.picklist(['connected', 'planned', 'decommissioning'])),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(WirelessLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
