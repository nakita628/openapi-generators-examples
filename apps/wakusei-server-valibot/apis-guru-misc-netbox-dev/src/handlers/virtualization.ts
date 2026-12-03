import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ClusterGroupSchema,
  ClusterSchema,
  ClusterTypeSchema,
  NestedTagSchema,
  VMInterfaceSchema,
  VirtualMachineWithConfigContextSchema,
  WritableClusterSchema,
  WritableVMInterfaceSchema,
  WritableVirtualMachineWithConfigContextSchema,
} from '../components'

export const getVirtualizationClusterGroups = os
  .route({ method: 'GET', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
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
      results: v.array(ClusterGroupSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationClusterGroups = os
  .route({
    method: 'POST',
    path: '/virtualization/cluster-groups/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(ClusterGroupSchema)
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterGroups = os
  .route({ method: 'PUT', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
  .input(ClusterGroupSchema)
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterGroups = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-groups/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationClusterGroups = os
  .route({ method: 'PATCH', path: '/virtualization/cluster-groups/', tags: ['virtualization'] })
  .input(ClusterGroupSchema)
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterGroupsId = os
  .route({ method: 'GET', path: '/virtualization/cluster-groups/{id}/', tags: ['virtualization'] })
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
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterGroupsId = os
  .route({ method: 'PUT', path: '/virtualization/cluster-groups/{id}/', tags: ['virtualization'] })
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
      cluster_count: v.optional(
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
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterGroupsId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-groups/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationClusterGroupsId = os
  .route({
    method: 'PATCH',
    path: '/virtualization/cluster-groups/{id}/',
    tags: ['virtualization'],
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
      cluster_count: v.optional(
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
  .output(ClusterGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterTypes = os
  .route({ method: 'GET', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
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
      results: v.array(ClusterTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationClusterTypes = os
  .route({
    method: 'POST',
    path: '/virtualization/cluster-types/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(ClusterTypeSchema)
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterTypes = os
  .route({ method: 'PUT', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
  .input(ClusterTypeSchema)
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterTypes = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-types/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationClusterTypes = os
  .route({ method: 'PATCH', path: '/virtualization/cluster-types/', tags: ['virtualization'] })
  .input(ClusterTypeSchema)
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusterTypesId = os
  .route({ method: 'GET', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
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
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusterTypesId = os
  .route({ method: 'PUT', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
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
      cluster_count: v.optional(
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
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusterTypesId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/cluster-types/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationClusterTypesId = os
  .route({ method: 'PATCH', path: '/virtualization/cluster-types/{id}/', tags: ['virtualization'] })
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
      cluster_count: v.optional(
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
  .output(ClusterTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClusters = os
  .route({ method: 'GET', path: '/virtualization/clusters/', tags: ['virtualization'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      group_id: v.optional(v.string()),
      group: v.optional(v.string()),
      type_id: v.optional(v.string()),
      type: v.optional(v.string()),
      status: v.optional(v.string()),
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
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
      group_id__n: v.optional(v.string()),
      group__n: v.optional(v.string()),
      type_id__n: v.optional(v.string()),
      type__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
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
      results: v.array(ClusterSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationClusters = os
  .route({
    method: 'POST',
    path: '/virtualization/clusters/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(WritableClusterSchema)
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClusters = os
  .route({ method: 'PUT', path: '/virtualization/clusters/', tags: ['virtualization'] })
  .input(WritableClusterSchema)
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClusters = os
  .route({
    method: 'DELETE',
    path: '/virtualization/clusters/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationClusters = os
  .route({ method: 'PATCH', path: '/virtualization/clusters/', tags: ['virtualization'] })
  .input(WritableClusterSchema)
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationClustersId = os
  .route({ method: 'GET', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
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
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationClustersId = os
  .route({ method: 'PUT', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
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
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      status: v.optional(
        v.picklist(['planned', 'staging', 'active', 'decommissioning', 'offline']),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      type: v.pipe(v.number(), v.integer()),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtualmachine_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationClustersId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/clusters/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationClustersId = os
  .route({ method: 'PATCH', path: '/virtualization/clusters/{id}/', tags: ['virtualization'] })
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
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      status: v.optional(
        v.picklist(['planned', 'staging', 'active', 'decommissioning', 'offline']),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      type: v.pipe(v.number(), v.integer()),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtualmachine_count: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
    }),
  )
  .output(ClusterSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationInterfaces = os
  .route({ method: 'GET', path: '/virtualization/interfaces/', tags: ['virtualization'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      name: v.optional(v.string()),
      enabled: v.optional(v.string()),
      mtu: v.optional(v.string()),
      description: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      cluster_id: v.optional(v.string()),
      cluster: v.optional(v.string()),
      virtual_machine_id: v.optional(v.string()),
      virtual_machine: v.optional(v.string()),
      parent_id: v.optional(v.string()),
      bridge_id: v.optional(v.string()),
      mac_address: v.optional(v.string()),
      vrf_id: v.optional(v.string()),
      vrf: v.optional(v.string()),
      l2vpn_id: v.optional(v.string()),
      l2vpn: v.optional(v.string()),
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
      mtu__n: v.optional(v.string()),
      mtu__lte: v.optional(v.string()),
      mtu__lt: v.optional(v.string()),
      mtu__gte: v.optional(v.string()),
      mtu__gt: v.optional(v.string()),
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
      cluster_id__n: v.optional(v.string()),
      cluster__n: v.optional(v.string()),
      virtual_machine_id__n: v.optional(v.string()),
      virtual_machine__n: v.optional(v.string()),
      parent_id__n: v.optional(v.string()),
      bridge_id__n: v.optional(v.string()),
      mac_address__n: v.optional(v.string()),
      mac_address__ic: v.optional(v.string()),
      mac_address__nic: v.optional(v.string()),
      mac_address__iew: v.optional(v.string()),
      mac_address__niew: v.optional(v.string()),
      mac_address__isw: v.optional(v.string()),
      mac_address__nisw: v.optional(v.string()),
      mac_address__ie: v.optional(v.string()),
      mac_address__nie: v.optional(v.string()),
      vrf_id__n: v.optional(v.string()),
      vrf__n: v.optional(v.string()),
      l2vpn_id__n: v.optional(v.string()),
      l2vpn__n: v.optional(v.string()),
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
      results: v.array(VMInterfaceSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationInterfaces = os
  .route({
    method: 'POST',
    path: '/virtualization/interfaces/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(WritableVMInterfaceSchema)
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationInterfaces = os
  .route({ method: 'PUT', path: '/virtualization/interfaces/', tags: ['virtualization'] })
  .input(WritableVMInterfaceSchema)
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationInterfaces = os
  .route({
    method: 'DELETE',
    path: '/virtualization/interfaces/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationInterfaces = os
  .route({ method: 'PATCH', path: '/virtualization/interfaces/', tags: ['virtualization'] })
  .input(WritableVMInterfaceSchema)
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationInterfacesId = os
  .route({ method: 'GET', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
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
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationInterfacesId = os
  .route({ method: 'PUT', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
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
      bridge: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      count_fhrp_groups: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      count_ipaddresses: v.optional(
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
      enabled: v.optional(v.boolean()),
      l2vpn_termination: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      mac_address: v.optional(v.nullable(v.string())),
      mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
      mtu: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536))),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      tagged_vlans: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtual_machine: v.pipe(v.number(), v.integer()),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationInterfacesId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/interfaces/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationInterfacesId = os
  .route({ method: 'PATCH', path: '/virtualization/interfaces/{id}/', tags: ['virtualization'] })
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
      bridge: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      count_fhrp_groups: v.optional(
        v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
      ),
      count_ipaddresses: v.optional(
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
      enabled: v.optional(v.boolean()),
      l2vpn_termination: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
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
      mac_address: v.optional(v.nullable(v.string())),
      mode: v.optional(v.picklist(['access', 'tagged', 'tagged-all'])),
      mtu: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65536))),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      parent: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      tagged_vlans: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      untagged_vlan: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      virtual_machine: v.pipe(v.number(), v.integer()),
      vrf: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    }),
  )
  .output(VMInterfaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationVirtualMachines = os
  .route({ method: 'GET', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
  .input(
    v.object({
      id: v.optional(v.string()),
      cluster: v.optional(v.string()),
      vcpus: v.optional(v.string()),
      memory: v.optional(v.string()),
      disk: v.optional(v.string()),
      created: v.optional(v.string()),
      last_updated: v.optional(v.string()),
      q: v.optional(v.string()),
      tag: v.optional(v.string()),
      tenant_group_id: v.optional(v.string()),
      tenant_group: v.optional(v.string()),
      tenant_id: v.optional(v.string()),
      tenant: v.optional(v.string()),
      contact: v.optional(v.string()),
      contact_role: v.optional(v.string()),
      contact_group: v.optional(v.string()),
      local_context_data: v.optional(v.string()),
      status: v.optional(v.string()),
      cluster_group_id: v.optional(v.string()),
      cluster_group: v.optional(v.string()),
      cluster_type_id: v.optional(v.string()),
      cluster_type: v.optional(v.string()),
      cluster_id: v.optional(v.string()),
      device_id: v.optional(v.string()),
      device: v.optional(v.string()),
      region_id: v.optional(v.string()),
      region: v.optional(v.string()),
      site_group_id: v.optional(v.string()),
      site_group: v.optional(v.string()),
      site_id: v.optional(v.string()),
      site: v.optional(v.string()),
      name: v.optional(v.string()),
      role_id: v.optional(v.string()),
      role: v.optional(v.string()),
      platform_id: v.optional(v.string()),
      platform: v.optional(v.string()),
      mac_address: v.optional(v.string()),
      has_primary_ip: v.optional(v.string()),
      id__n: v.optional(v.string()),
      id__lte: v.optional(v.string()),
      id__lt: v.optional(v.string()),
      id__gte: v.optional(v.string()),
      id__gt: v.optional(v.string()),
      cluster__n: v.optional(v.string()),
      vcpus__n: v.optional(v.string()),
      vcpus__lte: v.optional(v.string()),
      vcpus__lt: v.optional(v.string()),
      vcpus__gte: v.optional(v.string()),
      vcpus__gt: v.optional(v.string()),
      memory__n: v.optional(v.string()),
      memory__lte: v.optional(v.string()),
      memory__lt: v.optional(v.string()),
      memory__gte: v.optional(v.string()),
      memory__gt: v.optional(v.string()),
      disk__n: v.optional(v.string()),
      disk__lte: v.optional(v.string()),
      disk__lt: v.optional(v.string()),
      disk__gte: v.optional(v.string()),
      disk__gt: v.optional(v.string()),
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
      contact__n: v.optional(v.string()),
      contact_role__n: v.optional(v.string()),
      contact_group__n: v.optional(v.string()),
      status__n: v.optional(v.string()),
      cluster_group_id__n: v.optional(v.string()),
      cluster_group__n: v.optional(v.string()),
      cluster_type_id__n: v.optional(v.string()),
      cluster_type__n: v.optional(v.string()),
      cluster_id__n: v.optional(v.string()),
      device_id__n: v.optional(v.string()),
      device__n: v.optional(v.string()),
      region_id__n: v.optional(v.string()),
      region__n: v.optional(v.string()),
      site_group_id__n: v.optional(v.string()),
      site_group__n: v.optional(v.string()),
      site_id__n: v.optional(v.string()),
      site__n: v.optional(v.string()),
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
      role_id__n: v.optional(v.string()),
      role__n: v.optional(v.string()),
      platform_id__n: v.optional(v.string()),
      platform__n: v.optional(v.string()),
      mac_address__n: v.optional(v.string()),
      mac_address__ic: v.optional(v.string()),
      mac_address__nic: v.optional(v.string()),
      mac_address__iew: v.optional(v.string()),
      mac_address__niew: v.optional(v.string()),
      mac_address__isw: v.optional(v.string()),
      mac_address__nisw: v.optional(v.string()),
      mac_address__ie: v.optional(v.string()),
      mac_address__nie: v.optional(v.string()),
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
      results: v.array(VirtualMachineWithConfigContextSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualizationVirtualMachines = os
  .route({
    method: 'POST',
    path: '/virtualization/virtual-machines/',
    tags: ['virtualization'],
    successStatus: 201,
  })
  .input(WritableVirtualMachineWithConfigContextSchema)
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationVirtualMachines = os
  .route({ method: 'PUT', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
  .input(WritableVirtualMachineWithConfigContextSchema)
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationVirtualMachines = os
  .route({
    method: 'DELETE',
    path: '/virtualization/virtual-machines/',
    tags: ['virtualization'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVirtualizationVirtualMachines = os
  .route({ method: 'PATCH', path: '/virtualization/virtual-machines/', tags: ['virtualization'] })
  .input(WritableVirtualMachineWithConfigContextSchema)
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualizationVirtualMachinesId = os
  .route({
    method: 'GET',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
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
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVirtualizationVirtualMachinesId = os
  .route({
    method: 'PUT',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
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
      cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      comments: v.optional(v.string()),
      config_context: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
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
      device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      disk: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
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
      local_context_data: v.optional(v.nullable(v.object({}))),
      memory: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      status: v.optional(
        v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vcpus: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0.01)))),
    }),
  )
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVirtualizationVirtualMachinesId = os
  .route({
    method: 'DELETE',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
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

export const patchVirtualizationVirtualMachinesId = os
  .route({
    method: 'PATCH',
    path: '/virtualization/virtual-machines/{id}/',
    tags: ['virtualization'],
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
      cluster: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      comments: v.optional(v.string()),
      config_context: v.optional(v.pipe(v.object({}), v.metadata({ readOnly: true }))),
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
      device: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      disk: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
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
      local_context_data: v.optional(v.nullable(v.object({}))),
      memory: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      ),
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      platform: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      primary_ip: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
      primary_ip4: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      primary_ip6: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      role: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      site: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      status: v.optional(
        v.picklist(['offline', 'active', 'planned', 'staged', 'failed', 'decommissioning']),
      ),
      tags: v.optional(v.array(NestedTagSchema)),
      tenant: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
      url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      vcpus: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0.01)))),
    }),
  )
  .output(VirtualMachineWithConfigContextSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
