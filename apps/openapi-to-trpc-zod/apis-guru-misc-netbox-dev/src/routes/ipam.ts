import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ASNSchema,
  AggregateSchema,
  AvailableIPSchema,
  AvailablePrefixSchema,
  AvailableVLANSchema,
  FHRPGroupAssignmentSchema,
  FHRPGroupSchema,
  IPAddressSchema,
  IPRangeSchema,
  L2VPNSchema,
  L2VPNTerminationSchema,
  NestedIPAddressSchema,
  NestedTagSchema,
  PrefixSchema,
  RIRSchema,
  RoleSchema,
  RouteTargetSchema,
  ServiceSchema,
  ServiceTemplateSchema,
  VLANGroupSchema,
  VLANSchema,
  VRFSchema,
  WritableASNSchema,
  WritableAggregateSchema,
  WritableFHRPGroupAssignmentSchema,
  WritableIPAddressSchema,
  WritableIPRangeSchema,
  WritableL2VPNSchema,
  WritableL2VPNTerminationSchema,
  WritablePrefixSchema,
  WritableRouteTargetSchema,
  WritableServiceSchema,
  WritableServiceTemplateSchema,
  WritableVLANSchema,
  WritableVRFSchema,
} from '../components'

const t = initTRPC.create()

export const ipamRouter = t.router({
  getIpamAggregates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        date_added: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        family: z.number().exactOptional(),
        prefix: z.string().exactOptional(),
        rir_id: z.string().exactOptional(),
        rir: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        date_added__n: z.string().exactOptional(),
        date_added__lte: z.string().exactOptional(),
        date_added__lt: z.string().exactOptional(),
        date_added__gte: z.string().exactOptional(),
        date_added__gt: z.string().exactOptional(),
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
        rir_id__n: z.string().exactOptional(),
        rir__n: z.string().exactOptional(),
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
        results: z.array(AggregateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAggregates: t.procedure
    .input(WritableAggregateSchema)
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamAggregates: t.procedure
    .input(WritableAggregateSchema)
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAggregates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamAggregates: t.procedure
    .input(WritableAggregateSchema)
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamAggregatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AggregateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAggregatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        date_added: z.iso.date().nullable().exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        prefix: z.string(),
        rir: z.int(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAggregatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamAggregatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        date_added: z.iso.date().nullable().exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        prefix: z.string(),
        rir: z.int(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(AggregateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamAsns: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        asn: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        rir_id: z.string().exactOptional(),
        rir: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        asn__n: z.string().exactOptional(),
        asn__lte: z.string().exactOptional(),
        asn__lt: z.string().exactOptional(),
        asn__gte: z.string().exactOptional(),
        asn__gt: z.string().exactOptional(),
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
        rir_id__n: z.string().exactOptional(),
        rir__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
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
        results: z.array(ASNSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAsns: t.procedure
    .input(WritableASNSchema)
    .output(ASNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamAsns: t.procedure
    .input(WritableASNSchema)
    .output(ASNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAsns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamAsns: t.procedure
    .input(WritableASNSchema)
    .output(ASNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamAsnsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ASNSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamAsnsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .meta({ description: '32-bit autonomous system number' }),
        comments: z.string().exactOptional(),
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
        provider_count: z.int().meta({ readOnly: true }).exactOptional(),
        rir: z.int(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ASNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamAsnsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamAsnsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        asn: z
          .int()
          .min(1)
          .max(4294967295)
          .meta({ description: '32-bit autonomous system number' }),
        comments: z.string().exactOptional(),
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
        provider_count: z.int().meta({ readOnly: true }).exactOptional(),
        rir: z.int(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ASNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamFhrpGroupAssignments: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        interface_type: z.string().exactOptional(),
        interface_id: z.string().exactOptional(),
        priority: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        device: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        interface_type__n: z.string().exactOptional(),
        interface_id__n: z.string().exactOptional(),
        interface_id__lte: z.string().exactOptional(),
        interface_id__lt: z.string().exactOptional(),
        interface_id__gte: z.string().exactOptional(),
        interface_id__gt: z.string().exactOptional(),
        priority__n: z.string().exactOptional(),
        priority__lte: z.string().exactOptional(),
        priority__lt: z.string().exactOptional(),
        priority__gte: z.string().exactOptional(),
        priority__gt: z.string().exactOptional(),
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
        results: z.array(FHRPGroupAssignmentSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamFhrpGroupAssignments: t.procedure
    .input(WritableFHRPGroupAssignmentSchema)
    .output(FHRPGroupAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamFhrpGroupAssignments: t.procedure
    .input(WritableFHRPGroupAssignmentSchema)
    .output(FHRPGroupAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamFhrpGroupAssignments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamFhrpGroupAssignments: t.procedure
    .input(WritableFHRPGroupAssignmentSchema)
    .output(FHRPGroupAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamFhrpGroupAssignmentsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(FHRPGroupAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamFhrpGroupAssignmentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int(),
        interface: z.object({}).meta({ readOnly: true }).exactOptional(),
        interface_id: z.int().min(0).max(9223372036854776000),
        interface_type: z.string(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        priority: z.int().min(0).max(255),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FHRPGroupAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamFhrpGroupAssignmentsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamFhrpGroupAssignmentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int(),
        interface: z.object({}).meta({ readOnly: true }).exactOptional(),
        interface_id: z.int().min(0).max(9223372036854776000),
        interface_type: z.string(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        priority: z.int().min(0).max(255),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FHRPGroupAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamFhrpGroups: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        auth_key: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        auth_type: z.string().exactOptional(),
        related_ip: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group_id__lte: z.string().exactOptional(),
        group_id__lt: z.string().exactOptional(),
        group_id__gte: z.string().exactOptional(),
        group_id__gt: z.string().exactOptional(),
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
        auth_key__n: z.string().exactOptional(),
        auth_key__ic: z.string().exactOptional(),
        auth_key__nic: z.string().exactOptional(),
        auth_key__iew: z.string().exactOptional(),
        auth_key__niew: z.string().exactOptional(),
        auth_key__isw: z.string().exactOptional(),
        auth_key__nisw: z.string().exactOptional(),
        auth_key__ie: z.string().exactOptional(),
        auth_key__nie: z.string().exactOptional(),
        auth_key__empty: z.string().exactOptional(),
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
        protocol__n: z.string().exactOptional(),
        auth_type__n: z.string().exactOptional(),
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
        results: z.array(FHRPGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamFhrpGroups: t.procedure
    .input(FHRPGroupSchema)
    .output(FHRPGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamFhrpGroups: t.procedure
    .input(FHRPGroupSchema)
    .output(FHRPGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamFhrpGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamFhrpGroups: t.procedure
    .input(FHRPGroupSchema)
    .output(FHRPGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamFhrpGroupsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(FHRPGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamFhrpGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        auth_key: z.string().max(255).exactOptional(),
        auth_type: z.enum(['plaintext', 'md5']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group_id: z.int().min(0).max(32767),
        ip_addresses: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().max(100).exactOptional(),
        protocol: z.enum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FHRPGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamFhrpGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamFhrpGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        auth_key: z.string().max(255).exactOptional(),
        auth_type: z.enum(['plaintext', 'md5']).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group_id: z.int().min(0).max(32767),
        ip_addresses: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().max(100).exactOptional(),
        protocol: z.enum(['vrrp2', 'vrrp3', 'carp', 'clusterxl', 'hsrp', 'glbp', 'other']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(FHRPGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpAddresses: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        dns_name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        family: z.number().exactOptional(),
        parent: z.string().exactOptional(),
        address: z.string().exactOptional(),
        mask_length: z.number().exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        present_in_vrf_id: z.string().exactOptional(),
        present_in_vrf: z.string().exactOptional(),
        device: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        interface: z.string().exactOptional(),
        interface_id: z.string().exactOptional(),
        vminterface: z.string().exactOptional(),
        vminterface_id: z.string().exactOptional(),
        fhrpgroup_id: z.string().exactOptional(),
        assigned_to_interface: z.string().exactOptional(),
        status: z.string().exactOptional(),
        role: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        dns_name__n: z.string().exactOptional(),
        dns_name__ic: z.string().exactOptional(),
        dns_name__nic: z.string().exactOptional(),
        dns_name__iew: z.string().exactOptional(),
        dns_name__niew: z.string().exactOptional(),
        dns_name__isw: z.string().exactOptional(),
        dns_name__nisw: z.string().exactOptional(),
        dns_name__ie: z.string().exactOptional(),
        dns_name__nie: z.string().exactOptional(),
        dns_name__empty: z.string().exactOptional(),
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
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        interface__n: z.string().exactOptional(),
        interface_id__n: z.string().exactOptional(),
        vminterface__n: z.string().exactOptional(),
        vminterface_id__n: z.string().exactOptional(),
        fhrpgroup_id__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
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
        results: z.array(IPAddressSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpAddresses: t.procedure
    .input(WritableIPAddressSchema)
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamIpAddresses: t.procedure
    .input(WritableIPAddressSchema)
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpAddresses: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamIpAddresses: t.procedure
    .input(WritableIPAddressSchema)
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpAddressesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(IPAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpAddressesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
        assigned_object_type: z.string().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        dns_name: z
          .string()
          .regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
          .max(255)
          .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
          .exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        nat_inside: z
          .int()
          .nullable()
          .meta({ description: 'The IP for which this address is the "outside" IP' })
          .exactOptional(),
        nat_outside: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
        role: z
          .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
          .meta({ description: 'The functional role of this IP' })
          .exactOptional(),
        status: z
          .enum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac'])
          .meta({ description: 'The operational status of this IP' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpAddressesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamIpAddressesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000).nullable().exactOptional(),
        assigned_object_type: z.string().nullable().exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        dns_name: z
          .string()
          .regex(/^([0-9A-Za-z_-]+|\*)(\.[0-9A-Za-z_-]+)*\.?$/)
          .max(255)
          .meta({ description: 'Hostname or FQDN (not case-sensitive)' })
          .exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        nat_inside: z
          .int()
          .nullable()
          .meta({ description: 'The IP for which this address is the "outside" IP' })
          .exactOptional(),
        nat_outside: z.array(NestedIPAddressSchema).meta({ readOnly: true }).exactOptional(),
        role: z
          .enum(['loopback', 'secondary', 'anycast', 'vip', 'vrrp', 'hsrp', 'glbp', 'carp'])
          .meta({ description: 'The functional role of this IP' })
          .exactOptional(),
        status: z
          .enum(['active', 'reserved', 'deprecated', 'dhcp', 'slaac'])
          .meta({ description: 'The operational status of this IP' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpRanges: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        description: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        family: z.number().exactOptional(),
        start_address: z.string().exactOptional(),
        end_address: z.string().exactOptional(),
        contains: z.string().exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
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
        tenant_group_id__n: z.string().exactOptional(),
        tenant_group__n: z.string().exactOptional(),
        tenant_id__n: z.string().exactOptional(),
        tenant__n: z.string().exactOptional(),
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
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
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
        results: z.array(IPRangeSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpRanges: t.procedure
    .input(WritableIPRangeSchema)
    .output(IPRangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamIpRanges: t.procedure
    .input(WritableIPRangeSchema)
    .output(IPRangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpRanges: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamIpRanges: t.procedure
    .input(WritableIPRangeSchema)
    .output(IPRangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpRangesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(IPRangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamIpRangesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        children: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        end_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        role: z
          .int()
          .nullable()
          .meta({ description: 'The primary function of this range' })
          .exactOptional(),
        size: z.int().meta({ readOnly: true }).exactOptional(),
        start_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        status: z
          .enum(['active', 'reserved', 'deprecated'])
          .meta({ description: 'Operational status of this range' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPRangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamIpRangesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamIpRangesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        children: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        end_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        role: z
          .int()
          .nullable()
          .meta({ description: 'The primary function of this range' })
          .exactOptional(),
        size: z.int().meta({ readOnly: true }).exactOptional(),
        start_address: z.string().meta({ description: 'IPv4 or IPv6 address (with mask)' }),
        status: z
          .enum(['active', 'reserved', 'deprecated'])
          .meta({ description: 'Operational status of this range' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(IPRangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamIpRangesIdAvailableIps: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(AvailableIPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamIpRangesIdAvailableIps: t.procedure
    .input(
      z.object({
        id: z.int(),
        address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        family: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(z.array(IPAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamL2vpnTerminations: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        assigned_object_type_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        l2vpn_id: z.string().exactOptional(),
        l2vpn: z.string().exactOptional(),
        region: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        interface: z.string().exactOptional(),
        interface_id: z.string().exactOptional(),
        vminterface: z.string().exactOptional(),
        vminterface_id: z.string().exactOptional(),
        vlan: z.string().exactOptional(),
        vlan_vid: z.number().exactOptional(),
        vlan_id: z.string().exactOptional(),
        assigned_object_type: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        assigned_object_type_id__n: z.string().exactOptional(),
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
        l2vpn_id__n: z.string().exactOptional(),
        l2vpn__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        device_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        interface__n: z.string().exactOptional(),
        interface_id__n: z.string().exactOptional(),
        vminterface__n: z.string().exactOptional(),
        vminterface_id__n: z.string().exactOptional(),
        vlan__n: z.string().exactOptional(),
        vlan_vid__n: z.number().exactOptional(),
        vlan_vid__lte: z.number().exactOptional(),
        vlan_vid__lt: z.number().exactOptional(),
        vlan_vid__gte: z.number().exactOptional(),
        vlan_vid__gt: z.number().exactOptional(),
        vlan_id__n: z.string().exactOptional(),
        assigned_object_type__n: z.string().exactOptional(),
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
        results: z.array(L2VPNTerminationSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamL2vpnTerminations: t.procedure
    .input(WritableL2VPNTerminationSchema)
    .output(L2VPNTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamL2vpnTerminations: t.procedure
    .input(WritableL2VPNTerminationSchema)
    .output(L2VPNTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamL2vpnTerminations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamL2vpnTerminations: t.procedure
    .input(WritableL2VPNTerminationSchema)
    .output(L2VPNTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamL2vpnTerminationsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(L2VPNTerminationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamL2vpnTerminationsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000),
        assigned_object_type: z.string(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        l2vpn: z.int(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(L2VPNTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamL2vpnTerminationsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamL2vpnTerminationsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        assigned_object: z.object({}).meta({ readOnly: true }).exactOptional(),
        assigned_object_id: z.int().min(0).max(9223372036854776000),
        assigned_object_type: z.string(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        l2vpn: z.int(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(L2VPNTerminationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamL2vpns: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        identifier: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        type: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        import_target_id: z.string().exactOptional(),
        import_target: z.string().exactOptional(),
        export_target_id: z.string().exactOptional(),
        export_target: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        identifier__n: z.string().exactOptional(),
        identifier__lte: z.string().exactOptional(),
        identifier__lt: z.string().exactOptional(),
        identifier__gte: z.string().exactOptional(),
        identifier__gt: z.string().exactOptional(),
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
        type__n: z.string().exactOptional(),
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
        import_target_id__n: z.string().exactOptional(),
        import_target__n: z.string().exactOptional(),
        export_target_id__n: z.string().exactOptional(),
        export_target__n: z.string().exactOptional(),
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
        results: z.array(L2VPNSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamL2vpns: t.procedure
    .input(WritableL2VPNSchema)
    .output(L2VPNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamL2vpns: t.procedure
    .input(WritableL2VPNSchema)
    .output(L2VPNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamL2vpns: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamL2vpns: t.procedure
    .input(WritableL2VPNSchema)
    .output(L2VPNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamL2vpnsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(L2VPNSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamL2vpnsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        export_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        identifier: z
          .int()
          .min(-9223372036854776000)
          .max(9223372036854776000)
          .nullable()
          .exactOptional(),
        import_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z.enum([
          'vpws',
          'vpls',
          'vxlan',
          'vxlan-evpn',
          'mpls-evpn',
          'pbb-evpn',
          'epl',
          'evpl',
          'ep-lan',
          'evp-lan',
          'ep-tree',
          'evp-tree',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(L2VPNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamL2vpnsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamL2vpnsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        export_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        identifier: z
          .int()
          .min(-9223372036854776000)
          .max(9223372036854776000)
          .nullable()
          .exactOptional(),
        import_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        type: z.enum([
          'vpws',
          'vpls',
          'vxlan',
          'vxlan-evpn',
          'mpls-evpn',
          'pbb-evpn',
          'epl',
          'evpl',
          'ep-lan',
          'evp-lan',
          'ep-tree',
          'evp-tree',
        ]),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(L2VPNSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixes: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        is_pool: z.string().exactOptional(),
        mark_utilized: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        family: z.number().exactOptional(),
        prefix: z.string().exactOptional(),
        within: z.string().exactOptional(),
        within_include: z.string().exactOptional(),
        contains: z.string().exactOptional(),
        depth: z.string().exactOptional(),
        children: z.string().exactOptional(),
        mask_length: z.string().exactOptional(),
        mask_length__gte: z.number().exactOptional(),
        mask_length__lte: z.number().exactOptional(),
        vrf_id: z.string().exactOptional(),
        vrf: z.string().exactOptional(),
        present_in_vrf_id: z.string().exactOptional(),
        present_in_vrf: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        vlan_id: z.string().exactOptional(),
        vlan_vid: z.number().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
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
        depth__n: z.string().exactOptional(),
        depth__lte: z.string().exactOptional(),
        depth__lt: z.string().exactOptional(),
        depth__gte: z.string().exactOptional(),
        depth__gt: z.string().exactOptional(),
        children__n: z.string().exactOptional(),
        children__lte: z.string().exactOptional(),
        children__lt: z.string().exactOptional(),
        children__gte: z.string().exactOptional(),
        children__gt: z.string().exactOptional(),
        vrf_id__n: z.string().exactOptional(),
        vrf__n: z.string().exactOptional(),
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        vlan_id__n: z.string().exactOptional(),
        vlan_vid__n: z.number().exactOptional(),
        vlan_vid__lte: z.number().exactOptional(),
        vlan_vid__lt: z.number().exactOptional(),
        vlan_vid__gte: z.number().exactOptional(),
        vlan_vid__gt: z.number().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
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
        results: z.array(PrefixSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamPrefixes: t.procedure
    .input(WritablePrefixSchema)
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixes: t.procedure
    .input(WritablePrefixSchema)
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamPrefixes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamPrefixes: t.procedure
    .input(WritablePrefixSchema)
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PrefixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamPrefixesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        children: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        is_pool: z
          .boolean()
          .meta({ description: 'All IP addresses within this prefix are considered usable' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        mark_utilized: z.boolean().meta({ description: 'Treat as 100% utilized' }).exactOptional(),
        prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
        role: z
          .int()
          .nullable()
          .meta({ description: 'The primary function of this prefix' })
          .exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z
          .enum(['container', 'active', 'reserved', 'deprecated'])
          .meta({ description: 'Operational status of this prefix' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan: z.int().nullable().exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamPrefixesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamPrefixesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        children: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        family: z.string().meta({ readOnly: true }).exactOptional(),
        is_pool: z
          .boolean()
          .meta({ description: 'All IP addresses within this prefix are considered usable' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        mark_utilized: z.boolean().meta({ description: 'Treat as 100% utilized' }).exactOptional(),
        prefix: z.string().meta({ description: 'IPv4 or IPv6 network with mask' }),
        role: z
          .int()
          .nullable()
          .meta({ description: 'The primary function of this prefix' })
          .exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z
          .enum(['container', 'active', 'reserved', 'deprecated'])
          .meta({ description: 'Operational status of this prefix' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan: z.int().nullable().exactOptional(),
        vrf: z.int().nullable().exactOptional(),
      }),
    )
    .output(PrefixSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesIdAvailableIps: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(AvailableIPSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixesIdAvailableIps: t.procedure
    .input(
      z.object({
        id: z.int(),
        address: z.string().min(1).meta({ readOnly: true }).exactOptional(),
        family: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(z.array(IPAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamPrefixesIdAvailablePrefixes: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(AvailablePrefixSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamPrefixesIdAvailablePrefixes: t.procedure
    .input(z.object({ id: z.int(), prefix_length: z.int() }))
    .output(z.array(PrefixSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRirs: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        is_private: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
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
        results: z.array(RIRSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRirs: t.procedure
    .input(RIRSchema)
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamRirs: t.procedure
    .input(RIRSchema)
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRirs: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRirs: t.procedure
    .input(RIRSchema)
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRirsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RIRSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRirsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        is_private: z
          .boolean()
          .meta({ description: 'IP space managed by this RIR is considered private' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRirsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRirsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        aggregate_count: z.int().meta({ readOnly: true }).exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        is_private: z
          .boolean()
          .meta({ description: 'IP space managed by this RIR is considered private' })
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RIRSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRoles: t.procedure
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
        results: z.array(RoleSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRoles: t.procedure
    .input(RoleSchema)
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamRoles: t.procedure
    .input(RoleSchema)
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRoles: t.procedure
    .input(RoleSchema)
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRolesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRolesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRolesId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        weight: z.int().min(0).max(32767).exactOptional(),
      }),
    )
    .output(RoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRouteTargets: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        importing_vrf_id: z.string().exactOptional(),
        importing_vrf: z.string().exactOptional(),
        exporting_vrf_id: z.string().exactOptional(),
        exporting_vrf: z.string().exactOptional(),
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
        importing_vrf_id__n: z.string().exactOptional(),
        importing_vrf__n: z.string().exactOptional(),
        exporting_vrf_id__n: z.string().exactOptional(),
        exporting_vrf__n: z.string().exactOptional(),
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
        results: z.array(RouteTargetSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRouteTargets: t.procedure
    .input(WritableRouteTargetSchema)
    .output(RouteTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamRouteTargets: t.procedure
    .input(WritableRouteTargetSchema)
    .output(RouteTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRouteTargets: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRouteTargets: t.procedure
    .input(WritableRouteTargetSchema)
    .output(RouteTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamRouteTargetsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(RouteTargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamRouteTargetsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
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
        name: z
          .string()
          .min(1)
          .max(21)
          .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RouteTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamRouteTargetsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamRouteTargetsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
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
        name: z
          .string()
          .min(1)
          .max(21)
          .meta({ description: 'Route target value (formatted in accordance with RFC 4360)' }),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(RouteTargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServiceTemplates: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        port: z.number().exactOptional(),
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
        protocol__n: z.string().exactOptional(),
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
        results: z.array(ServiceTemplateSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServiceTemplates: t.procedure
    .input(WritableServiceTemplateSchema)
    .output(ServiceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamServiceTemplates: t.procedure
    .input(WritableServiceTemplateSchema)
    .output(ServiceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServiceTemplates: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamServiceTemplates: t.procedure
    .input(WritableServiceTemplateSchema)
    .output(ServiceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServiceTemplatesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ServiceTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServiceTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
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
        ports: z.array(z.int().min(1).max(65535)),
        protocol: z.enum(['tcp', 'udp', 'sctp']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ServiceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServiceTemplatesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamServiceTemplatesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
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
        ports: z.array(z.int().min(1).max(65535)),
        protocol: z.enum(['tcp', 'udp', 'sctp']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ServiceTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServices: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        protocol: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        device_id: z.string().exactOptional(),
        device: z.string().exactOptional(),
        virtual_machine_id: z.string().exactOptional(),
        virtual_machine: z.string().exactOptional(),
        ipaddress_id: z.string().exactOptional(),
        ipaddress: z.string().exactOptional(),
        port: z.number().exactOptional(),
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
        protocol__n: z.string().exactOptional(),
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
        device_id__n: z.string().exactOptional(),
        device__n: z.string().exactOptional(),
        virtual_machine_id__n: z.string().exactOptional(),
        virtual_machine__n: z.string().exactOptional(),
        ipaddress_id__n: z.string().exactOptional(),
        ipaddress__n: z.string().exactOptional(),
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
        results: z.array(ServiceSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServices: t.procedure
    .input(WritableServiceSchema)
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamServices: t.procedure
    .input(WritableServiceSchema)
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServices: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamServices: t.procedure
    .input(WritableServiceSchema)
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamServicesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ServiceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamServicesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        ipaddresses: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        ports: z.array(z.int().min(1).max(65535)),
        protocol: z.enum(['tcp', 'udp', 'sctp']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtual_machine: z.int().nullable().exactOptional(),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamServicesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamServicesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device: z.int().nullable().exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        ipaddresses: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        ports: z.array(z.int().min(1).max(65535)),
        protocol: z.enum(['tcp', 'udp', 'sctp']),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        virtual_machine: z.int().nullable().exactOptional(),
      }),
    )
    .output(ServiceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlanGroups: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        min_vid: z.string().exactOptional(),
        max_vid: z.string().exactOptional(),
        description: z.string().exactOptional(),
        scope_id: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        scope_type: z.string().exactOptional(),
        region: z.number().exactOptional(),
        sitegroup: z.number().exactOptional(),
        site: z.number().exactOptional(),
        location: z.number().exactOptional(),
        rack: z.number().exactOptional(),
        clustergroup: z.number().exactOptional(),
        cluster: z.number().exactOptional(),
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
        min_vid__n: z.string().exactOptional(),
        min_vid__lte: z.string().exactOptional(),
        min_vid__lt: z.string().exactOptional(),
        min_vid__gte: z.string().exactOptional(),
        min_vid__gt: z.string().exactOptional(),
        max_vid__n: z.string().exactOptional(),
        max_vid__lte: z.string().exactOptional(),
        max_vid__lt: z.string().exactOptional(),
        max_vid__gte: z.string().exactOptional(),
        max_vid__gt: z.string().exactOptional(),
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
        scope_id__n: z.string().exactOptional(),
        scope_id__lte: z.string().exactOptional(),
        scope_id__lt: z.string().exactOptional(),
        scope_id__gte: z.string().exactOptional(),
        scope_id__gt: z.string().exactOptional(),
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
        scope_type__n: z.string().exactOptional(),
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
        results: z.array(VLANGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlanGroups: t.procedure
    .input(VLANGroupSchema)
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVlanGroups: t.procedure
    .input(VLANGroupSchema)
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlanGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVlanGroups: t.procedure
    .input(VLANGroupSchema)
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlanGroupsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(VLANGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlanGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
        max_vid: z
          .int()
          .min(1)
          .max(4094)
          .meta({ description: 'Highest permissible ID of a child VLAN' })
          .exactOptional(),
        min_vid: z
          .int()
          .min(1)
          .max(4094)
          .meta({ description: 'Lowest permissible ID of a child VLAN' })
          .exactOptional(),
        name: z.string().min(1).max(100),
        scope: z.object({}).meta({ readOnly: true }).exactOptional(),
        scope_id: z.int().nullable().exactOptional(),
        scope_type: z.string().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlanGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVlanGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
        max_vid: z
          .int()
          .min(1)
          .max(4094)
          .meta({ description: 'Highest permissible ID of a child VLAN' })
          .exactOptional(),
        min_vid: z
          .int()
          .min(1)
          .max(4094)
          .meta({ description: 'Lowest permissible ID of a child VLAN' })
          .exactOptional(),
        name: z.string().min(1).max(100),
        scope: z.object({}).meta({ readOnly: true }).exactOptional(),
        scope_id: z.int().nullable().exactOptional(),
        scope_type: z.string().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VLANGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlanGroupsIdAvailableVlans: t.procedure
    .input(z.object({ id: z.int() }))
    .output(z.array(AvailableVLANSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVlanGroupsIdAvailableVlans: t.procedure
    .input(
      z.object({
        id: z.int(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(64),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
      }),
    )
    .output(z.array(VLANSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlans: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        vid: z.string().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        region_id: z.string().exactOptional(),
        region: z.string().exactOptional(),
        site_group_id: z.string().exactOptional(),
        site_group: z.string().exactOptional(),
        site_id: z.string().exactOptional(),
        site: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        status: z.string().exactOptional(),
        available_on_device: z.string().exactOptional(),
        available_on_virtualmachine: z.string().exactOptional(),
        l2vpn_id: z.string().exactOptional(),
        l2vpn: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        vid__n: z.string().exactOptional(),
        vid__lte: z.string().exactOptional(),
        vid__lt: z.string().exactOptional(),
        vid__gte: z.string().exactOptional(),
        vid__gt: z.string().exactOptional(),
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
        region_id__n: z.string().exactOptional(),
        region__n: z.string().exactOptional(),
        site_group_id__n: z.string().exactOptional(),
        site_group__n: z.string().exactOptional(),
        site_id__n: z.string().exactOptional(),
        site__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
        role__n: z.string().exactOptional(),
        status__n: z.string().exactOptional(),
        l2vpn_id__n: z.string().exactOptional(),
        l2vpn__n: z.string().exactOptional(),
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
        results: z.array(VLANSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlans: t.procedure
    .input(WritableVLANSchema)
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVlans: t.procedure
    .input(WritableVLANSchema)
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlans: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVlans: t.procedure
    .input(WritableVLANSchema)
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVlansId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(VLANSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVlansId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
        l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vid: z.int().min(1).max(4094),
      }),
    )
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVlansId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVlansId: t.procedure
    .input(
      z.object({
        id: z.int(),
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
        l2vpn_termination: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(64),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        role: z.int().nullable().exactOptional(),
        site: z.int().nullable().exactOptional(),
        status: z.enum(['active', 'reserved', 'deprecated']).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        vid: z.int().min(1).max(4094),
      }),
    )
    .output(VLANSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVrfs: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        rd: z.string().exactOptional(),
        enforce_unique: z.string().exactOptional(),
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        tenant_group_id: z.string().exactOptional(),
        tenant_group: z.string().exactOptional(),
        tenant_id: z.string().exactOptional(),
        tenant: z.string().exactOptional(),
        import_target_id: z.string().exactOptional(),
        import_target: z.string().exactOptional(),
        export_target_id: z.string().exactOptional(),
        export_target: z.string().exactOptional(),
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
        rd__n: z.string().exactOptional(),
        rd__ic: z.string().exactOptional(),
        rd__nic: z.string().exactOptional(),
        rd__iew: z.string().exactOptional(),
        rd__niew: z.string().exactOptional(),
        rd__isw: z.string().exactOptional(),
        rd__nisw: z.string().exactOptional(),
        rd__ie: z.string().exactOptional(),
        rd__nie: z.string().exactOptional(),
        rd__empty: z.string().exactOptional(),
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
        import_target_id__n: z.string().exactOptional(),
        import_target__n: z.string().exactOptional(),
        export_target_id__n: z.string().exactOptional(),
        export_target__n: z.string().exactOptional(),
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
        results: z.array(VRFSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVrfs: t.procedure
    .input(WritableVRFSchema)
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpamVrfs: t.procedure
    .input(WritableVRFSchema)
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVrfs: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVrfs: t.procedure
    .input(WritableVRFSchema)
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpamVrfsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(VRFSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpamVrfsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enforce_unique: z
          .boolean()
          .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
          .exactOptional(),
        export_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        import_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rd: z
          .string()
          .max(21)
          .nullable()
          .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpamVrfsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchIpamVrfsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        enforce_unique: z
          .boolean()
          .meta({ description: 'Prevent duplicate prefixes/IP addresses within this VRF' })
          .exactOptional(),
        export_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        import_targets: z
          .array(z.int())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rd: z
          .string()
          .max(21)
          .nullable()
          .meta({ description: 'Unique route distinguisher (as defined in RFC 4364)' })
          .exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        tenant: z.int().nullable().exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(VRFSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
