import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CircuitSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  NestedCableSchema,
  ProviderSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
} from '../components'

export const getCircuitsCircuitTerminations = os
  .route({
    method: 'GET',
    path: '/circuits/circuit-terminations/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      term_side: z.string().exactOptional(),
      port_speed: z.string().exactOptional(),
      upstream_speed: z.string().exactOptional(),
      xconnect_id: z.string().exactOptional(),
      q: z.string().exactOptional(),
      circuit_id: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      term_side__n: z.string().exactOptional(),
      port_speed__n: z.string().exactOptional(),
      port_speed__lte: z.string().exactOptional(),
      port_speed__lt: z.string().exactOptional(),
      port_speed__gte: z.string().exactOptional(),
      port_speed__gt: z.string().exactOptional(),
      upstream_speed__n: z.string().exactOptional(),
      upstream_speed__lte: z.string().exactOptional(),
      upstream_speed__lt: z.string().exactOptional(),
      upstream_speed__gte: z.string().exactOptional(),
      upstream_speed__gt: z.string().exactOptional(),
      xconnect_id__n: z.string().exactOptional(),
      xconnect_id__ic: z.string().exactOptional(),
      xconnect_id__nic: z.string().exactOptional(),
      xconnect_id__iew: z.string().exactOptional(),
      xconnect_id__niew: z.string().exactOptional(),
      xconnect_id__isw: z.string().exactOptional(),
      xconnect_id__nisw: z.string().exactOptional(),
      xconnect_id__ie: z.string().exactOptional(),
      xconnect_id__nie: z.string().exactOptional(),
      circuit_id__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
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
      results: z.array(CircuitTerminationSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCircuitsCircuitTerminations = os
  .route({
    method: 'POST',
    path: '/circuits/circuit-terminations/',
    tags: ['circuits'],
    successStatus: 201,
  })
  .input(WritableCircuitTerminationSchema)
  .output(CircuitTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuitTerminationsId = os
  .route({
    method: 'GET',
    path: '/circuits/circuit-terminations/{id}/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CircuitTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsCircuitTerminationsId = os
  .route({ method: 'PUT', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cable: NestedCableSchema.exactOptional(),
      circuit: z.int(),
      connected_endpoint: z
        .record(z.string(), z.string())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
      connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
      description: z.string().max(200).exactOptional(),
      port_speed: z.int().min(0).max(2147483647),
      pp_info: z.string().max(100).exactOptional(),
      site: z.int(),
      term_side: z.enum(['A', 'Z']),
      upstream_speed: z
        .int()
        .min(0)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Upstream speed, if different from port speed' })
        .exactOptional(),
      xconnect_id: z.string().max(50).exactOptional(),
    }),
  )
  .output(CircuitTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsCircuitTerminationsId = os
  .route({
    method: 'DELETE',
    path: '/circuits/circuit-terminations/{id}/',
    tags: ['circuits'],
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

export const patchCircuitsCircuitTerminationsId = os
  .route({ method: 'PATCH', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cable: NestedCableSchema.exactOptional(),
      circuit: z.int(),
      connected_endpoint: z
        .record(z.string(), z.string())
        .meta({
          description: '\nReturn the appropriate serializer for the type of connected object.\n',
          readOnly: true,
        })
        .exactOptional(),
      connected_endpoint_type: z.string().meta({ readOnly: true }).exactOptional(),
      connection_status: z.union([z.literal(false), z.literal(true)]).exactOptional(),
      description: z.string().max(200).exactOptional(),
      port_speed: z.int().min(0).max(2147483647),
      pp_info: z.string().max(100).exactOptional(),
      site: z.int(),
      term_side: z.enum(['A', 'Z']),
      upstream_speed: z
        .int()
        .min(0)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Upstream speed, if different from port speed' })
        .exactOptional(),
      xconnect_id: z.string().max(50).exactOptional(),
    }),
  )
  .output(CircuitTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuitTypes = os
  .route({
    method: 'GET',
    path: '/circuits/circuit-types/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      q: z.string().exactOptional(),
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
      results: z.array(CircuitTypeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCircuitsCircuitTypes = os
  .route({
    method: 'POST',
    path: '/circuits/circuit-types/',
    tags: ['circuits'],
    successStatus: 201,
  })
  .input(CircuitTypeSchema)
  .output(CircuitTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuitTypesId = os
  .route({
    method: 'GET',
    path: '/circuits/circuit-types/{id}/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CircuitTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsCircuitTypesId = os
  .route({ method: 'PUT', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
    }),
  )
  .output(CircuitTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsCircuitTypesId = os
  .route({
    method: 'DELETE',
    path: '/circuits/circuit-types/{id}/',
    tags: ['circuits'],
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

export const patchCircuitsCircuitTypesId = os
  .route({ method: 'PATCH', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      description: z.string().max(200).exactOptional(),
      name: z.string().min(1).max(50),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
    }),
  )
  .output(CircuitTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuits = os
  .route({
    method: 'GET',
    path: '/circuits/circuits/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      cid: z.string().exactOptional(),
      install_date: z.string().exactOptional(),
      commit_rate: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
      provider_id: z.string().exactOptional(),
      provider: z.string().exactOptional(),
      type_id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      status: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
      cid__n: z.string().exactOptional(),
      cid__ic: z.string().exactOptional(),
      cid__nic: z.string().exactOptional(),
      cid__iew: z.string().exactOptional(),
      cid__niew: z.string().exactOptional(),
      cid__isw: z.string().exactOptional(),
      cid__nisw: z.string().exactOptional(),
      cid__ie: z.string().exactOptional(),
      cid__nie: z.string().exactOptional(),
      install_date__n: z.string().exactOptional(),
      install_date__lte: z.string().exactOptional(),
      install_date__lt: z.string().exactOptional(),
      install_date__gte: z.string().exactOptional(),
      install_date__gt: z.string().exactOptional(),
      commit_rate__n: z.string().exactOptional(),
      commit_rate__lte: z.string().exactOptional(),
      commit_rate__lt: z.string().exactOptional(),
      commit_rate__gte: z.string().exactOptional(),
      commit_rate__gt: z.string().exactOptional(),
      tenant_group_id__n: z.string().exactOptional(),
      tenant_group__n: z.string().exactOptional(),
      tenant_id__n: z.string().exactOptional(),
      tenant__n: z.string().exactOptional(),
      provider_id__n: z.string().exactOptional(),
      provider__n: z.string().exactOptional(),
      type_id__n: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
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
      results: z.array(CircuitSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCircuitsCircuits = os
  .route({ method: 'POST', path: '/circuits/circuits/', tags: ['circuits'], successStatus: 201 })
  .input(WritableCircuitSchema)
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuitsId = os
  .route({
    method: 'GET',
    path: '/circuits/circuits/{id}/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsCircuitsId = os
  .route({ method: 'PUT', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cid: z.string().min(1).max(50),
      comments: z.string().exactOptional(),
      commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      install_date: z.iso.date().nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      provider: z.int(),
      status: z
        .enum(['planned', 'provisioning', 'active', 'offline', 'deprovisioning', 'decommissioned'])
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      termination_a: z.string().meta({ readOnly: true }).exactOptional(),
      termination_z: z.string().meta({ readOnly: true }).exactOptional(),
      type: z.int(),
    }),
  )
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsCircuitsId = os
  .route({
    method: 'DELETE',
    path: '/circuits/circuits/{id}/',
    tags: ['circuits'],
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

export const patchCircuitsCircuitsId = os
  .route({ method: 'PATCH', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      cid: z.string().min(1).max(50),
      comments: z.string().exactOptional(),
      commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      install_date: z.iso.date().nullable().exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      provider: z.int(),
      status: z
        .enum(['planned', 'provisioning', 'active', 'offline', 'deprovisioning', 'decommissioned'])
        .exactOptional(),
      tags: z.array(z.string().min(1)).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      termination_a: z.string().meta({ readOnly: true }).exactOptional(),
      termination_z: z.string().meta({ readOnly: true }).exactOptional(),
      type: z.int(),
    }),
  )
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsProviders = os
  .route({
    method: 'GET',
    path: '/circuits/providers/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      asn: z.string().exactOptional(),
      account: z.string().exactOptional(),
      created: z.string().exactOptional(),
      created__gte: z.string().exactOptional(),
      created__lte: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      last_updated__gte: z.string().exactOptional(),
      last_updated__lte: z.string().exactOptional(),
      q: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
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
      asn__n: z.string().exactOptional(),
      asn__lte: z.string().exactOptional(),
      asn__lt: z.string().exactOptional(),
      asn__gte: z.string().exactOptional(),
      asn__gt: z.string().exactOptional(),
      account__n: z.string().exactOptional(),
      account__ic: z.string().exactOptional(),
      account__nic: z.string().exactOptional(),
      account__iew: z.string().exactOptional(),
      account__niew: z.string().exactOptional(),
      account__isw: z.string().exactOptional(),
      account__nisw: z.string().exactOptional(),
      account__ie: z.string().exactOptional(),
      account__nie: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      tag__n: z.string().exactOptional(),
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
      results: z.array(ProviderSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCircuitsProviders = os
  .route({ method: 'POST', path: '/circuits/providers/', tags: ['circuits'], successStatus: 201 })
  .input(ProviderSchema)
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsProvidersId = os
  .route({
    method: 'GET',
    path: '/circuits/providers/{id}/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsProvidersId = os
  .route({ method: 'PUT', path: '/circuits/providers/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      account: z.string().max(30).exactOptional(),
      admin_contact: z.string().exactOptional(),
      asn: z
        .int()
        .min(1)
        .max(4294967295)
        .nullable()
        .meta({ description: '32-bit autonomous system number' })
        .exactOptional(),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(50),
      noc_contact: z.string().exactOptional(),
      portal_url: z.url().max(200).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      tags: z.array(z.string().min(1)).exactOptional(),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsProvidersId = os
  .route({
    method: 'DELETE',
    path: '/circuits/providers/{id}/',
    tags: ['circuits'],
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

export const patchCircuitsProvidersId = os
  .route({ method: 'PATCH', path: '/circuits/providers/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      account: z.string().max(30).exactOptional(),
      admin_contact: z.string().exactOptional(),
      asn: z
        .int()
        .min(1)
        .max(4294967295)
        .nullable()
        .meta({ description: '32-bit autonomous system number' })
        .exactOptional(),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
      created: z.iso.date().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      last_updated: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      name: z.string().min(1).max(50),
      noc_contact: z.string().exactOptional(),
      portal_url: z.url().max(200).exactOptional(),
      slug: z
        .string()
        .regex(/^[-a-zA-Z0-9_]+$/)
        .min(1)
        .max(50),
      tags: z.array(z.string().min(1)).exactOptional(),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsProvidersIdGraphs = os
  .route({
    method: 'GET',
    path: '/circuits/providers/{id}/graphs/',
    tags: ['circuits'],
    description: 'A convenience method for rendering graphs for a particular provider.',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
