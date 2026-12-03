import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContactAssignmentSchema,
  ContactGroupSchema,
  ContactRoleSchema,
  ContactSchema,
  NestedTagSchema,
  TenantGroupSchema,
  TenantSchema,
  WritableContactAssignmentSchema,
  WritableContactGroupSchema,
  WritableContactSchema,
  WritableTenantGroupSchema,
  WritableTenantSchema,
} from '../components'

const t = initTRPC.create()

export const tenancyRouter = t.router({
  getTenancyContactAssignments: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        content_type_id: z.string().exactOptional(),
        object_id: z.string().exactOptional(),
        priority: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        contact_id: z.string().exactOptional(),
        role_id: z.string().exactOptional(),
        role: z.string().exactOptional(),
        id__n: z.string().exactOptional(),
        id__lte: z.string().exactOptional(),
        id__lt: z.string().exactOptional(),
        id__gte: z.string().exactOptional(),
        id__gt: z.string().exactOptional(),
        content_type_id__n: z.string().exactOptional(),
        object_id__n: z.string().exactOptional(),
        object_id__lte: z.string().exactOptional(),
        object_id__lt: z.string().exactOptional(),
        object_id__gte: z.string().exactOptional(),
        object_id__gt: z.string().exactOptional(),
        priority__n: z.string().exactOptional(),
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
        content_type__n: z.string().exactOptional(),
        contact_id__n: z.string().exactOptional(),
        role_id__n: z.string().exactOptional(),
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
        results: z.array(ContactAssignmentSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactAssignments: t.procedure
    .input(WritableContactAssignmentSchema)
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyContactAssignments: t.procedure
    .input(WritableContactAssignmentSchema)
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactAssignments: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactAssignments: t.procedure
    .input(WritableContactAssignmentSchema)
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactAssignmentsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ContactAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactAssignmentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        contact: z.int(),
        content_type: z.string(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        object: z.object({}).meta({ readOnly: true }).exactOptional(),
        object_id: z.int().min(0).max(9223372036854776000),
        priority: z.enum(['primary', 'secondary', 'tertiary', 'inactive']).exactOptional(),
        role: z.int(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactAssignmentsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactAssignmentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        contact: z.int(),
        content_type: z.string(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        object: z.object({}).meta({ readOnly: true }).exactOptional(),
        object_id: z.int().min(0).max(9223372036854776000),
        priority: z.enum(['primary', 'secondary', 'tertiary', 'inactive']).exactOptional(),
        role: z.int(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactGroups: t.procedure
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
        results: z.array(ContactGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactGroups: t.procedure
    .input(WritableContactGroupSchema)
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyContactGroups: t.procedure
    .input(WritableContactGroupSchema)
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactGroups: t.procedure
    .input(WritableContactGroupSchema)
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactGroupsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ContactGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        contact_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      }),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactGroupsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactGroupsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        _depth: z.int().meta({ readOnly: true }).exactOptional(),
        contact_count: z.int().meta({ readOnly: true }).exactOptional(),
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
      }),
    )
    .output(ContactGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactRoles: t.procedure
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
        results: z.array(ContactRoleSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactRoles: t.procedure
    .input(ContactRoleSchema)
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyContactRoles: t.procedure
    .input(ContactRoleSchema)
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactRoles: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactRoles: t.procedure
    .input(ContactRoleSchema)
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactRolesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ContactRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactRolesId: t.procedure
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
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactRolesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactRolesId: t.procedure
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
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContacts: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        title: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        email: z.string().exactOptional(),
        address: z.string().exactOptional(),
        link: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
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
        title__n: z.string().exactOptional(),
        title__ic: z.string().exactOptional(),
        title__nic: z.string().exactOptional(),
        title__iew: z.string().exactOptional(),
        title__niew: z.string().exactOptional(),
        title__isw: z.string().exactOptional(),
        title__nisw: z.string().exactOptional(),
        title__ie: z.string().exactOptional(),
        title__nie: z.string().exactOptional(),
        title__empty: z.string().exactOptional(),
        phone__n: z.string().exactOptional(),
        phone__ic: z.string().exactOptional(),
        phone__nic: z.string().exactOptional(),
        phone__iew: z.string().exactOptional(),
        phone__niew: z.string().exactOptional(),
        phone__isw: z.string().exactOptional(),
        phone__nisw: z.string().exactOptional(),
        phone__ie: z.string().exactOptional(),
        phone__nie: z.string().exactOptional(),
        phone__empty: z.string().exactOptional(),
        email__n: z.string().exactOptional(),
        email__ic: z.string().exactOptional(),
        email__nic: z.string().exactOptional(),
        email__iew: z.string().exactOptional(),
        email__niew: z.string().exactOptional(),
        email__isw: z.string().exactOptional(),
        email__nisw: z.string().exactOptional(),
        email__ie: z.string().exactOptional(),
        email__nie: z.string().exactOptional(),
        email__empty: z.string().exactOptional(),
        address__n: z.string().exactOptional(),
        address__ic: z.string().exactOptional(),
        address__nic: z.string().exactOptional(),
        address__iew: z.string().exactOptional(),
        address__niew: z.string().exactOptional(),
        address__isw: z.string().exactOptional(),
        address__nisw: z.string().exactOptional(),
        address__ie: z.string().exactOptional(),
        address__nie: z.string().exactOptional(),
        address__empty: z.string().exactOptional(),
        link__n: z.string().exactOptional(),
        link__ic: z.string().exactOptional(),
        link__nic: z.string().exactOptional(),
        link__iew: z.string().exactOptional(),
        link__niew: z.string().exactOptional(),
        link__isw: z.string().exactOptional(),
        link__nisw: z.string().exactOptional(),
        link__ie: z.string().exactOptional(),
        link__nie: z.string().exactOptional(),
        link__empty: z.string().exactOptional(),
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
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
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
        results: z.array(ContactSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContacts: t.procedure
    .input(WritableContactSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyContacts: t.procedure
    .input(WritableContactSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContacts: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContacts: t.procedure
    .input(WritableContactSchema)
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyContactsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(ContactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyContactsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        address: z.string().max(200).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        email: z.email().max(254).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link: z.url().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        phone: z.string().max(50).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        title: z.string().max(100).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyContactsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyContactsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        address: z.string().max(200).exactOptional(),
        comments: z.string().exactOptional(),
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        email: z.email().max(254).exactOptional(),
        group: z.int().nullable().exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        link: z.url().max(200).exactOptional(),
        name: z.string().min(1).max(100),
        phone: z.string().max(50).exactOptional(),
        tags: z.array(NestedTagSchema).exactOptional(),
        title: z.string().max(100).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(ContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTenancyTenantGroups: t.procedure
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
        results: z.array(TenantGroupSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyTenantGroups: t.procedure
    .input(WritableTenantGroupSchema)
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyTenantGroups: t.procedure
    .input(WritableTenantGroupSchema)
    .output(TenantGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyTenantGroups: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyTenantGroups: t.procedure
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
        tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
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
        tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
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
        description: z.string().exactOptional(),
        created: z.string().exactOptional(),
        last_updated: z.string().exactOptional(),
        q: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        contact_role: z.string().exactOptional(),
        contact_group: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        group: z.string().exactOptional(),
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
        contact__n: z.string().exactOptional(),
        contact_role__n: z.string().exactOptional(),
        contact_group__n: z.string().exactOptional(),
        group_id__n: z.string().exactOptional(),
        group__n: z.string().exactOptional(),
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
        results: z.array(TenantSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTenancyTenants: t.procedure
    .input(WritableTenantSchema)
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTenancyTenants: t.procedure
    .input(WritableTenantSchema)
    .output(TenantSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTenancyTenants: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenancyTenants: t.procedure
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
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
        created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        custom_fields: z.object({}).default({}).exactOptional(),
        description: z.string().max(200).exactOptional(),
        device_count: z.int().meta({ readOnly: true }).exactOptional(),
        display: z.string().meta({ readOnly: true }).exactOptional(),
        group: z.int().nullable().exactOptional(),
        ipaddress_count: z.int().meta({ readOnly: true }).exactOptional(),
        last_updated: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string().min(1).max(100),
        prefix_count: z.int().meta({ readOnly: true }).exactOptional(),
        rack_count: z.int().meta({ readOnly: true }).exactOptional(),
        site_count: z.int().meta({ readOnly: true }).exactOptional(),
        slug: z
          .string()
          .regex(/^[-a-zA-Z0-9_]+$/)
          .min(1)
          .max(100),
        tags: z.array(NestedTagSchema).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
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
