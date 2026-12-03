import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  TenantGroupSchema,
  TenantSchema,
  WritableTenantGroupSchema,
  WritableTenantSchema,
} from '../components'

const t = initTRPC.create()

export const tenancyRouter = t.router({
  getTenancyTenantGroups: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        description: z.string().exactOptional(),
        q: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        description__n: z.string().exactOptional(),
        description__ic: z.string().exactOptional(),
        description__nic: z.string().exactOptional(),
        description__iew: z.string().exactOptional(),
        description__niew: z.string().exactOptional(),
        description__isw: z.string().exactOptional(),
        description__nisw: z.string().exactOptional(),
        description__ie: z.string().exactOptional(),
        description__nie: z.string().exactOptional(),
        parent_id__n: z.string().exactOptional(),
        parent__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(TenantGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyTenantGroups: t.procedure
    .input(WritableTenantGroupSchema)
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyTenantGroupsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TenantGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyTenantGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyTenantGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyTenantGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        description: z.string().max(200).exactOptional(),
        name: z.string().min(1).max(50),
        parent: z.int().nullable().exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyTenants: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        created: z.string().exactOptional(),
        created__gte: z.string().exactOptional(),
        created__lte: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        last_updated__gte: z.string().exactOptional(),
        last_updated__lte: z.string().exactOptional(),
        q: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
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
        slug__n: z.string().exactOptional(),
        slug__ic: z.string().exactOptional(),
        slug__nic: z.string().exactOptional(),
        slug__iew: z.string().exactOptional(),
        slug__niew: z.string().exactOptional(),
        slug__isw: z.string().exactOptional(),
        slug__nisw: z.string().exactOptional(),
        slug__ie: z.string().exactOptional(),
        slug__nie: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
        tag__n: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.int(),
        next: z.url().nullable().exactOptional(),
        previous: z.url().nullable().exactOptional(),
        results: z.array(TenantSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyTenants: t.procedure
    .input(WritableTenantSchema)
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyTenantsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(TenantSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyTenantsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(30),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyTenantsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyTenantsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
        cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso.date().meta({ readOnly: true }).exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        name: z.string().min(1).max(30),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(50),
        tags: z.array(z.string().min(1)).exactOptional(),
        virtualmachine_count: z.int().meta({ readOnly: true }).exactOptional(),
        vlan_count: z.int().meta({ readOnly: true }).exactOptional(),
        vrf_count: z.int().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
