import { os } from '@orpc/server'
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

export const getTenancyContactAssignments = os
  .route({ method: 'GET', path: '/tenancy/contact-assignments/', tags: ['tenancy'] })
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
      results: z.array(ContactAssignmentSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyContactAssignments = os
  .route({
    method: 'POST',
    path: '/tenancy/contact-assignments/',
    tags: ['tenancy'],
    successStatus: 201,
  })
  .input(WritableContactAssignmentSchema)
  .output(ContactAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactAssignments = os
  .route({ method: 'PUT', path: '/tenancy/contact-assignments/', tags: ['tenancy'] })
  .input(WritableContactAssignmentSchema)
  .output(ContactAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyContactAssignments = os
  .route({
    method: 'DELETE',
    path: '/tenancy/contact-assignments/',
    tags: ['tenancy'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenancyContactAssignments = os
  .route({ method: 'PATCH', path: '/tenancy/contact-assignments/', tags: ['tenancy'] })
  .input(WritableContactAssignmentSchema)
  .output(ContactAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContactAssignmentsId = os
  .route({ method: 'GET', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ContactAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactAssignmentsId = os
  .route({ method: 'PUT', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      contact: z.int(),
      content_type: z.string(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyContactAssignmentsId = os
  .route({
    method: 'DELETE',
    path: '/tenancy/contact-assignments/{id}/',
    tags: ['tenancy'],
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

export const patchTenancyContactAssignmentsId = os
  .route({ method: 'PATCH', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      contact: z.int(),
      content_type: z.string(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContactGroups = os
  .route({ method: 'GET', path: '/tenancy/contact-groups/', tags: ['tenancy'] })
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
      results: z.array(ContactGroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyContactGroups = os
  .route({
    method: 'POST',
    path: '/tenancy/contact-groups/',
    tags: ['tenancy'],
    successStatus: 201,
  })
  .input(WritableContactGroupSchema)
  .output(ContactGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactGroups = os
  .route({ method: 'PUT', path: '/tenancy/contact-groups/', tags: ['tenancy'] })
  .input(WritableContactGroupSchema)
  .output(ContactGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyContactGroups = os
  .route({
    method: 'DELETE',
    path: '/tenancy/contact-groups/',
    tags: ['tenancy'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenancyContactGroups = os
  .route({ method: 'PATCH', path: '/tenancy/contact-groups/', tags: ['tenancy'] })
  .input(WritableContactGroupSchema)
  .output(ContactGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContactGroupsId = os
  .route({ method: 'GET', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ContactGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactGroupsId = os
  .route({ method: 'PUT', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      contact_count: z.int().meta({ readOnly: true }).exactOptional(),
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
    }),
  )
  .output(ContactGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyContactGroupsId = os
  .route({
    method: 'DELETE',
    path: '/tenancy/contact-groups/{id}/',
    tags: ['tenancy'],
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

export const patchTenancyContactGroupsId = os
  .route({ method: 'PATCH', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      _depth: z.int().meta({ readOnly: true }).exactOptional(),
      contact_count: z.int().meta({ readOnly: true }).exactOptional(),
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
    }),
  )
  .output(ContactGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContactRoles = os
  .route({ method: 'GET', path: '/tenancy/contact-roles/', tags: ['tenancy'] })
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
      results: z.array(ContactRoleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyContactRoles = os
  .route({ method: 'POST', path: '/tenancy/contact-roles/', tags: ['tenancy'], successStatus: 201 })
  .input(ContactRoleSchema)
  .output(ContactRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactRoles = os
  .route({ method: 'PUT', path: '/tenancy/contact-roles/', tags: ['tenancy'] })
  .input(ContactRoleSchema)
  .output(ContactRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyContactRoles = os
  .route({
    method: 'DELETE',
    path: '/tenancy/contact-roles/',
    tags: ['tenancy'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenancyContactRoles = os
  .route({ method: 'PATCH', path: '/tenancy/contact-roles/', tags: ['tenancy'] })
  .input(ContactRoleSchema)
  .output(ContactRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContactRolesId = os
  .route({ method: 'GET', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ContactRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactRolesId = os
  .route({ method: 'PUT', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyContactRolesId = os
  .route({
    method: 'DELETE',
    path: '/tenancy/contact-roles/{id}/',
    tags: ['tenancy'],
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

export const patchTenancyContactRolesId = os
  .route({ method: 'PATCH', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContacts = os
  .route({ method: 'GET', path: '/tenancy/contacts/', tags: ['tenancy'] })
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
      results: z.array(ContactSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyContacts = os
  .route({ method: 'POST', path: '/tenancy/contacts/', tags: ['tenancy'], successStatus: 201 })
  .input(WritableContactSchema)
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContacts = os
  .route({ method: 'PUT', path: '/tenancy/contacts/', tags: ['tenancy'] })
  .input(WritableContactSchema)
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyContacts = os
  .route({ method: 'DELETE', path: '/tenancy/contacts/', tags: ['tenancy'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenancyContacts = os
  .route({ method: 'PATCH', path: '/tenancy/contacts/', tags: ['tenancy'] })
  .input(WritableContactSchema)
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContactsId = os
  .route({ method: 'GET', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactsId = os
  .route({ method: 'PUT', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      address: z.string().max(200).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyContactsId = os
  .route({
    method: 'DELETE',
    path: '/tenancy/contacts/{id}/',
    tags: ['tenancy'],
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

export const patchTenancyContactsId = os
  .route({ method: 'PATCH', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      address: z.string().max(200).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenantGroups = os
  .route({ method: 'GET', path: '/tenancy/tenant-groups/', tags: ['tenancy'] })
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
      results: z.array(TenantGroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyTenantGroups = os
  .route({ method: 'POST', path: '/tenancy/tenant-groups/', tags: ['tenancy'], successStatus: 201 })
  .input(WritableTenantGroupSchema)
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenantGroups = os
  .route({ method: 'PUT', path: '/tenancy/tenant-groups/', tags: ['tenancy'] })
  .input(WritableTenantGroupSchema)
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyTenantGroups = os
  .route({
    method: 'DELETE',
    path: '/tenancy/tenant-groups/',
    tags: ['tenancy'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenancyTenantGroups = os
  .route({ method: 'PATCH', path: '/tenancy/tenant-groups/', tags: ['tenancy'] })
  .input(WritableTenantGroupSchema)
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenantGroupsId = os
  .route({ method: 'GET', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenantGroupsId = os
  .route({ method: 'PUT', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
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
      tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenancyTenantGroupsId = os
  .route({ method: 'PATCH', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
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
      tenant_count: z.int().meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenants = os
  .route({ method: 'GET', path: '/tenancy/tenants/', tags: ['tenancy'] })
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
      results: z.array(TenantSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTenancyTenants = os
  .route({ method: 'POST', path: '/tenancy/tenants/', tags: ['tenancy'], successStatus: 201 })
  .input(WritableTenantSchema)
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenants = os
  .route({ method: 'PUT', path: '/tenancy/tenants/', tags: ['tenancy'] })
  .input(WritableTenantSchema)
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyTenants = os
  .route({ method: 'DELETE', path: '/tenancy/tenants/', tags: ['tenancy'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTenancyTenants = os
  .route({ method: 'PATCH', path: '/tenancy/tenants/', tags: ['tenancy'] })
  .input(WritableTenantSchema)
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenantsId = os
  .route({ method: 'GET', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenantsId = os
  .route({ method: 'PUT', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTenancyTenantsId = os
  .route({
    method: 'DELETE',
    path: '/tenancy/tenants/{id}/',
    tags: ['tenancy'],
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

export const patchTenancyTenantsId = os
  .route({ method: 'PATCH', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      cluster_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
