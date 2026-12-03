import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(v.string()),
      content_type_id: v.optional(v.string()),
      object_id: v.optional(v.string()),
      priority: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      content_type: v.optional(v.string()),
      contact_id: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      content_type_id__n: v.optional(v.string()),
      object_id__n: v.optional(v.string()),
      object_id__lte: v.optional(v.string()),
      object_id__lt: v.optional(v.string()),
      object_id__gte: v.optional(v.string()),
      object_id__gt: v.optional(v.string()),
      priority__n: v.optional(v.string()),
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
      content_type__n: v.optional(v.string()),
      contact_id__n: v.optional(v.string()),
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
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
      results: v.array(ContactAssignmentSchema),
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
  .output(ContactAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactAssignmentsId = os
  .route({ method: 'PUT', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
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
      contact: v.pipe(v.number(), v.integer()),
      content_type: v.string(),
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
      object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
      priority: v.optional(v.picklist(['primary', 'secondary', 'tertiary', 'inactive'])),
      role: v.pipe(v.number(), v.integer()),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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

export const patchTenancyContactAssignmentsId = os
  .route({ method: 'PATCH', path: '/tenancy/contact-assignments/{id}/', tags: ['tenancy'] })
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
      contact: v.pipe(v.number(), v.integer()),
      content_type: v.string(),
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
      object: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
      object_id: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(9223372036854776000)),
      priority: v.optional(v.picklist(['primary', 'secondary', 'tertiary', 'inactive'])),
      role: v.pipe(v.number(), v.integer()),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(ContactAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContactGroups = os
  .route({ method: 'GET', path: '/tenancy/contact-groups/', tags: ['tenancy'] })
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
      results: v.array(ContactGroupSchema),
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
  .output(ContactGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactGroupsId = os
  .route({ method: 'PUT', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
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
      contact_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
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

export const patchTenancyContactGroupsId = os
  .route({ method: 'PATCH', path: '/tenancy/contact-groups/{id}/', tags: ['tenancy'] })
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
      contact_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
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
    }),
  )
  .output(ContactGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContactRoles = os
  .route({ method: 'GET', path: '/tenancy/contact-roles/', tags: ['tenancy'] })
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
      results: v.array(ContactRoleSchema),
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
  .output(ContactRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactRolesId = os
  .route({ method: 'PUT', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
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
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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

export const patchTenancyContactRolesId = os
  .route({ method: 'PATCH', path: '/tenancy/contact-roles/{id}/', tags: ['tenancy'] })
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
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(ContactRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyContacts = os
  .route({ method: 'GET', path: '/tenancy/contacts/', tags: ['tenancy'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      title: v.optional(v.string()),
      phone: v.optional(v.string()),
      email: v.optional(v.string()),
      address: v.optional(v.string()),
      link: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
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
      title__n: v.optional(v.string()),
      title__ic: v.optional(v.string()),
      title__nic: v.optional(v.string()),
      title__iew: v.optional(v.string()),
      title__niew: v.optional(v.string()),
      title__isw: v.optional(v.string()),
      title__nisw: v.optional(v.string()),
      title__ie: v.optional(v.string()),
      title__nie: v.optional(v.string()),
      title__empty: v.optional(v.string()),
      phone__n: v.optional(v.string()),
      phone__ic: v.optional(v.string()),
      phone__nic: v.optional(v.string()),
      phone__iew: v.optional(v.string()),
      phone__niew: v.optional(v.string()),
      phone__isw: v.optional(v.string()),
      phone__nisw: v.optional(v.string()),
      phone__ie: v.optional(v.string()),
      phone__nie: v.optional(v.string()),
      phone__empty: v.optional(v.string()),
      email__n: v.optional(v.string()),
      email__ic: v.optional(v.string()),
      email__nic: v.optional(v.string()),
      email__iew: v.optional(v.string()),
      email__niew: v.optional(v.string()),
      email__isw: v.optional(v.string()),
      email__nisw: v.optional(v.string()),
      email__ie: v.optional(v.string()),
      email__nie: v.optional(v.string()),
      email__empty: v.optional(v.string()),
      address__n: v.optional(v.string()),
      address__ic: v.optional(v.string()),
      address__nic: v.optional(v.string()),
      address__iew: v.optional(v.string()),
      address__niew: v.optional(v.string()),
      address__isw: v.optional(v.string()),
      address__nisw: v.optional(v.string()),
      address__ie: v.optional(v.string()),
      address__nie: v.optional(v.string()),
      address__empty: v.optional(v.string()),
      link__n: v.optional(v.string()),
      link__ic: v.optional(v.string()),
      link__nic: v.optional(v.string()),
      link__iew: v.optional(v.string()),
      link__niew: v.optional(v.string()),
      link__isw: v.optional(v.string()),
      link__nisw: v.optional(v.string()),
      link__ie: v.optional(v.string()),
      link__nie: v.optional(v.string()),
      link__empty: v.optional(v.string()),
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
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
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
      results: v.array(ContactSchema),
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
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyContactsId = os
  .route({ method: 'PUT', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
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
      address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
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
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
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
      link: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      phone: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
      tags: v.optional(v.array(NestedTagSchema)),
      title: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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

export const patchTenancyContactsId = os
  .route({ method: 'PATCH', path: '/tenancy/contacts/{id}/', tags: ['tenancy'] })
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
      address: v.optional(v.pipe(v.string(), v.maxCodePoints(200))),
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
      email: v.optional(v.pipe(v.string(), v.email(), v.maxCodePoints(254))),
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
      link: v.optional(v.pipe(v.string(), v.url(), v.maxCodePoints(200))),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      phone: v.optional(v.pipe(v.string(), v.maxCodePoints(50))),
      tags: v.optional(v.array(NestedTagSchema)),
      title: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(ContactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenantGroups = os
  .route({ method: 'GET', path: '/tenancy/tenant-groups/', tags: ['tenancy'] })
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
      results: v.array(TenantGroupSchema),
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
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenantGroupsId = os
  .route({ method: 'PUT', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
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
      tenant_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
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

export const patchTenancyTenantGroupsId = os
  .route({ method: 'PATCH', path: '/tenancy/tenant-groups/{id}/', tags: ['tenancy'] })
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
      tenant_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
    }),
  )
  .output(TenantGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTenancyTenants = os
  .route({ method: 'GET', path: '/tenancy/tenants/', tags: ['tenancy'] })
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
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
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
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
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
      results: v.array(TenantSchema),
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
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTenancyTenantsId = os
  .route({ method: 'PUT', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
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
      circuit_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      cluster_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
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
      device_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      ipaddress_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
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
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rack_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      site_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtualmachine_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      vlan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      vrf_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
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

export const patchTenancyTenantsId = os
  .route({ method: 'PATCH', path: '/tenancy/tenants/{id}/', tags: ['tenancy'] })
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
      circuit_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      cluster_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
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
      device_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      display: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      group: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      ipaddress_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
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
      prefix_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      rack_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      site_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      slug: v.pipe(
        v.string(),
        v.regex(/^[-a-zA-Z0-9_]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(100),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtualmachine_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      vlan_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      vrf_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(TenantSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
