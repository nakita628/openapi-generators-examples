import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const wirelessRouter = t.router({
  getWirelessWirelessLanGroups: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          name: v.string(),
          slug: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          parent_id: v.string(),
          parent: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          name__n: v.string(),
          name__ic: v.string(),
          name__nic: v.string(),
          name__iew: v.string(),
          name__niew: v.string(),
          name__isw: v.string(),
          name__nisw: v.string(),
          name__ie: v.string(),
          name__nie: v.string(),
          name__empty: v.string(),
          slug__n: v.string(),
          slug__ic: v.string(),
          slug__nic: v.string(),
          slug__iew: v.string(),
          slug__niew: v.string(),
          slug__isw: v.string(),
          slug__nisw: v.string(),
          slug__ie: v.string(),
          slug__nie: v.string(),
          slug__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          parent_id__n: v.string(),
          parent__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(WirelessLANGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLanGroups: t.procedure
    .input(WritableWirelessLANGroupSchema)
    .output(WirelessLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessWirelessLanGroups: t.procedure
    .input(WritableWirelessLANGroupSchema)
    .output(WirelessLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLanGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLanGroups: t.procedure
    .input(WritableWirelessLANGroupSchema)
    .output(WirelessLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLanGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(WirelessLANGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLanGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
        custom_fields: v.optional(v.object({}), {}),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLanGroupsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessWirelessLanGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
        custom_fields: v.optional(v.object({}), {}),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLans: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          ssid: v.string(),
          auth_psk: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          group_id: v.string(),
          group: v.string(),
          status: v.string(),
          vlan_id: v.string(),
          auth_type: v.string(),
          auth_cipher: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          ssid__n: v.string(),
          ssid__ic: v.string(),
          ssid__nic: v.string(),
          ssid__iew: v.string(),
          ssid__niew: v.string(),
          ssid__isw: v.string(),
          ssid__nisw: v.string(),
          ssid__ie: v.string(),
          ssid__nie: v.string(),
          ssid__empty: v.string(),
          auth_psk__n: v.string(),
          auth_psk__ic: v.string(),
          auth_psk__nic: v.string(),
          auth_psk__iew: v.string(),
          auth_psk__niew: v.string(),
          auth_psk__isw: v.string(),
          auth_psk__nisw: v.string(),
          auth_psk__ie: v.string(),
          auth_psk__nie: v.string(),
          auth_psk__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          group_id__n: v.string(),
          group__n: v.string(),
          status__n: v.string(),
          vlan_id__n: v.string(),
          auth_type__n: v.string(),
          auth_cipher__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(WirelessLANSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLans: t.procedure
    .input(WritableWirelessLANSchema)
    .output(WirelessLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessWirelessLans: t.procedure
    .input(WritableWirelessLANSchema)
    .output(WirelessLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLans: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLans: t.procedure
    .input(WritableWirelessLANSchema)
    .output(WirelessLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLansId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(WirelessLANSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLansId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
        custom_fields: v.optional(v.object({}), {}),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLansId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessWirelessLansId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
        custom_fields: v.optional(v.object({}), {}),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLinks: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.string(),
          ssid: v.string(),
          auth_psk: v.string(),
          description: v.string(),
          created: v.string(),
          last_updated: v.string(),
          q: v.string(),
          tag: v.string(),
          tenant_group_id: v.string(),
          tenant_group: v.string(),
          tenant_id: v.string(),
          tenant: v.string(),
          interface_a_id: v.string(),
          interface_b_id: v.string(),
          status: v.string(),
          auth_type: v.string(),
          auth_cipher: v.string(),
          id__n: v.string(),
          id__lte: v.string(),
          id__lt: v.string(),
          id__gte: v.string(),
          id__gt: v.string(),
          ssid__n: v.string(),
          ssid__ic: v.string(),
          ssid__nic: v.string(),
          ssid__iew: v.string(),
          ssid__niew: v.string(),
          ssid__isw: v.string(),
          ssid__nisw: v.string(),
          ssid__ie: v.string(),
          ssid__nie: v.string(),
          ssid__empty: v.string(),
          auth_psk__n: v.string(),
          auth_psk__ic: v.string(),
          auth_psk__nic: v.string(),
          auth_psk__iew: v.string(),
          auth_psk__niew: v.string(),
          auth_psk__isw: v.string(),
          auth_psk__nisw: v.string(),
          auth_psk__ie: v.string(),
          auth_psk__nie: v.string(),
          auth_psk__empty: v.string(),
          description__n: v.string(),
          description__ic: v.string(),
          description__nic: v.string(),
          description__iew: v.string(),
          description__niew: v.string(),
          description__isw: v.string(),
          description__nisw: v.string(),
          description__ie: v.string(),
          description__nie: v.string(),
          description__empty: v.string(),
          created__n: v.string(),
          created__lte: v.string(),
          created__lt: v.string(),
          created__gte: v.string(),
          created__gt: v.string(),
          last_updated__n: v.string(),
          last_updated__lte: v.string(),
          last_updated__lt: v.string(),
          last_updated__gte: v.string(),
          last_updated__gt: v.string(),
          tag__n: v.string(),
          tenant_group_id__n: v.string(),
          tenant_group__n: v.string(),
          tenant_id__n: v.string(),
          tenant__n: v.string(),
          interface_a_id__n: v.string(),
          interface_a_id__lte: v.string(),
          interface_a_id__lt: v.string(),
          interface_a_id__gte: v.string(),
          interface_a_id__gt: v.string(),
          interface_b_id__n: v.string(),
          interface_b_id__lte: v.string(),
          interface_b_id__lt: v.string(),
          interface_b_id__gte: v.string(),
          interface_b_id__gt: v.string(),
          status__n: v.string(),
          auth_type__n: v.string(),
          auth_cipher__n: v.string(),
          ordering: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.object({
        count: v.pipe(v.number(), v.integer()),
        next: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        previous: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        results: v.array(WirelessLinkSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLinks: t.procedure
    .input(WritableWirelessLinkSchema)
    .output(WirelessLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessWirelessLinks: t.procedure
    .input(WritableWirelessLinkSchema)
    .output(WirelessLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLinks: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLinks: t.procedure
    .input(WritableWirelessLinkSchema)
    .output(WirelessLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLinksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(WirelessLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLinksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
        custom_fields: v.optional(v.object({}), {}),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLinksId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessWirelessLinksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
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
        custom_fields: v.optional(v.object({}), {}),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
