import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const wirelessRouter = t.router({
  getWirelessWirelessLanGroups: t.procedure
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
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    .input(z.object({ id: z.int() }))
    .output(WirelessLANGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLanGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLanGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLanGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLans: t.procedure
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
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    .input(z.object({ id: z.int() }))
    .output(WirelessLANSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLansId: t.procedure
    .input(
      z.object({
        id: z.int(),
        auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
        auth_psk: z.string().max(64).exactOptional(),
        auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLansId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLansId: t.procedure
    .input(
      z.object({
        id: z.int(),
        auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
        auth_psk: z.string().max(64).exactOptional(),
        auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWirelessWirelessLinks: t.procedure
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
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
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
    .input(z.object({ id: z.int() }))
    .output(WirelessLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWirelessWirelessLinksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
        auth_psk: z.string().max(64).exactOptional(),
        auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessWirelessLinksId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWirelessWirelessLinksId: t.procedure
    .input(
      z.object({
        id: z.int(),
        auth_cipher: z.enum(['auto', 'tkip', 'aes']).exactOptional(),
        auth_psk: z.string().max(64).exactOptional(),
        auth_type: z.enum(['open', 'wep', 'wpa-personal', 'wpa-enterprise']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
