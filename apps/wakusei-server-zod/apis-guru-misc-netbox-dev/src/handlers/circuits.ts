import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CircuitSchema,
  CircuitTerminationSchema,
  CircuitTypeSchema,
  NestedCableSchema,
  NestedTagSchema,
  ProviderNetworkSchema,
  ProviderSchema,
  WritableCircuitSchema,
  WritableCircuitTerminationSchema,
  WritableProviderNetworkSchema,
  WritableProviderSchema,
} from '../components'

export const getCircuitsCircuitTerminations = os
  .route({ method: 'GET', path: '/circuits/circuit-terminations/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      term_side: z.string().exactOptional(),
      port_speed: z.string().exactOptional(),
      upstream_speed: z.string().exactOptional(),
      xconnect_id: z.string().exactOptional(),
      description: z.string().exactOptional(),
      cable_end: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      cabled: z.string().exactOptional(),
      occupied: z.string().exactOptional(),
      circuit_id: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      provider_network_id: z.string().exactOptional(),
      id__n: z.string().exactOptional(),
      id__lte: z.string().exactOptional(),
      id__lt: z.string().exactOptional(),
      id__gte: z.string().exactOptional(),
      id__gt: z.string().exactOptional(),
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
      xconnect_id__empty: z.string().exactOptional(),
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
      cable_end__n: z.string().exactOptional(),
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
      circuit_id__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      provider_network_id__n: z.string().exactOptional(),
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

export const putCircuitsCircuitTerminations = os
  .route({ method: 'PUT', path: '/circuits/circuit-terminations/', tags: ['circuits'] })
  .input(WritableCircuitTerminationSchema)
  .output(CircuitTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsCircuitTerminations = os
  .route({
    method: 'DELETE',
    path: '/circuits/circuit-terminations/',
    tags: ['circuits'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsCircuitTerminations = os
  .route({ method: 'PATCH', path: '/circuits/circuit-terminations/', tags: ['circuits'] })
  .input(WritableCircuitTerminationSchema)
  .output(CircuitTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuitTerminationsId = os
  .route({ method: 'GET', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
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
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      circuit: z.int(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      port_speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
      pp_info: z.string().max(100).exactOptional(),
      provider_network: z.int().nullable().exactOptional(),
      site: z.int().nullable().exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      term_side: z.enum(['A', 'Z']),
      upstream_speed: z
        .int()
        .min(0)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Upstream speed, if different from port speed' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      _occupied: z.boolean().meta({ readOnly: true }).exactOptional(),
      cable: NestedCableSchema.exactOptional(),
      cable_end: z.string().min(1).meta({ readOnly: true }).exactOptional(),
      circuit: z.int(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      link_peers: z
        .array(z.string().nullable())
        .meta({
          description: '\nReturn the appropriate serializer for the link termination model.\n',
          readOnly: true,
        })
        .exactOptional(),
      link_peers_type: z.string().meta({ readOnly: true }).exactOptional(),
      mark_connected: z
        .boolean()
        .meta({ description: 'Treat as if a cable is connected' })
        .exactOptional(),
      port_speed: z.int().min(0).max(2147483647).nullable().exactOptional(),
      pp_info: z.string().max(100).exactOptional(),
      provider_network: z.int().nullable().exactOptional(),
      site: z.int().nullable().exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      term_side: z.enum(['A', 'Z']),
      upstream_speed: z
        .int()
        .min(0)
        .max(2147483647)
        .nullable()
        .meta({ description: 'Upstream speed, if different from port speed' })
        .exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
      xconnect_id: z.string().max(50).exactOptional(),
    }),
  )
  .output(CircuitTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuitTerminationsIdPaths = os
  .route({
    method: 'GET',
    path: '/circuits/circuit-terminations/{id}/paths/',
    tags: ['circuits'],
    description: 'Return all CablePaths which traverse a given pass-through port.',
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

export const getCircuitsCircuitTypes = os
  .route({ method: 'GET', path: '/circuits/circuit-types/', tags: ['circuits'] })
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

export const putCircuitsCircuitTypes = os
  .route({ method: 'PUT', path: '/circuits/circuit-types/', tags: ['circuits'] })
  .input(CircuitTypeSchema)
  .output(CircuitTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsCircuitTypes = os
  .route({
    method: 'DELETE',
    path: '/circuits/circuit-types/',
    tags: ['circuits'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsCircuitTypes = os
  .route({ method: 'PATCH', path: '/circuits/circuit-types/', tags: ['circuits'] })
  .input(CircuitTypeSchema)
  .output(CircuitTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuitTypesId = os
  .route({ method: 'GET', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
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
  .output(CircuitTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuits = os
  .route({ method: 'GET', path: '/circuits/circuits/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      cid: z.string().exactOptional(),
      description: z.string().exactOptional(),
      install_date: z.string().exactOptional(),
      termination_date: z.string().exactOptional(),
      commit_rate: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      tenant_group_id: z.string().exactOptional(),
      tenant_group: z.string().exactOptional(),
      tenant_id: z.string().exactOptional(),
      tenant: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
      provider_id: z.string().exactOptional(),
      provider: z.string().exactOptional(),
      provider_network_id: z.string().exactOptional(),
      type_id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      status: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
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
      cid__empty: z.string().exactOptional(),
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
      install_date__n: z.string().exactOptional(),
      install_date__lte: z.string().exactOptional(),
      install_date__lt: z.string().exactOptional(),
      install_date__gte: z.string().exactOptional(),
      install_date__gt: z.string().exactOptional(),
      termination_date__n: z.string().exactOptional(),
      termination_date__lte: z.string().exactOptional(),
      termination_date__lt: z.string().exactOptional(),
      termination_date__gte: z.string().exactOptional(),
      termination_date__gt: z.string().exactOptional(),
      commit_rate__n: z.string().exactOptional(),
      commit_rate__lte: z.string().exactOptional(),
      commit_rate__lt: z.string().exactOptional(),
      commit_rate__gte: z.string().exactOptional(),
      commit_rate__gt: z.string().exactOptional(),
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
      contact__n: z.string().exactOptional(),
      contact_role__n: z.string().exactOptional(),
      contact_group__n: z.string().exactOptional(),
      provider_id__n: z.string().exactOptional(),
      provider__n: z.string().exactOptional(),
      provider_network_id__n: z.string().exactOptional(),
      type_id__n: z.string().exactOptional(),
      type__n: z.string().exactOptional(),
      status__n: z.string().exactOptional(),
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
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
      results: z.array(CircuitSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCircuitsCircuits = os
  .route({ method: 'POST', path: '/circuits/circuits/', tags: ['circuits'], successStatus: 201 })
  .input(WritableCircuitSchema)
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsCircuits = os
  .route({ method: 'PUT', path: '/circuits/circuits/', tags: ['circuits'] })
  .input(WritableCircuitSchema)
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsCircuits = os
  .route({ method: 'DELETE', path: '/circuits/circuits/', tags: ['circuits'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsCircuits = os
  .route({ method: 'PATCH', path: '/circuits/circuits/', tags: ['circuits'] })
  .input(WritableCircuitSchema)
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuitsId = os
  .route({ method: 'GET', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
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
      cid: z.string().min(1).max(100),
      comments: z.string().exactOptional(),
      commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      install_date: z.iso.date().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      provider: z.int(),
      status: z
        .enum(['planned', 'provisioning', 'active', 'offline', 'deprovisioning', 'decommissioned'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      termination_a: z.int().nullable().meta({ readOnly: true }).exactOptional(),
      termination_date: z.iso.date().nullable().exactOptional(),
      termination_z: z.int().nullable().meta({ readOnly: true }).exactOptional(),
      type: z.int(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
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
      cid: z.string().min(1).max(100),
      comments: z.string().exactOptional(),
      commit_rate: z.int().min(0).max(2147483647).nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).nullable().meta({ readOnly: true }).exactOptional(),
      custom_fields: z.object({}).default({}).exactOptional(),
      description: z.string().max(200).exactOptional(),
      display: z.string().meta({ readOnly: true }).exactOptional(),
      install_date: z.iso.date().nullable().exactOptional(),
      last_updated: z.iso
        .datetime({ offset: true })
        .nullable()
        .meta({ readOnly: true })
        .exactOptional(),
      provider: z.int(),
      status: z
        .enum(['planned', 'provisioning', 'active', 'offline', 'deprovisioning', 'decommissioned'])
        .exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      tenant: z.int().nullable().exactOptional(),
      termination_a: z.int().nullable().meta({ readOnly: true }).exactOptional(),
      termination_date: z.iso.date().nullable().exactOptional(),
      termination_z: z.int().nullable().meta({ readOnly: true }).exactOptional(),
      type: z.int(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsProviderNetworks = os
  .route({ method: 'GET', path: '/circuits/provider-networks/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      service_id: z.string().exactOptional(),
      description: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      provider_id: z.string().exactOptional(),
      provider: z.string().exactOptional(),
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
      service_id__n: z.string().exactOptional(),
      service_id__ic: z.string().exactOptional(),
      service_id__nic: z.string().exactOptional(),
      service_id__iew: z.string().exactOptional(),
      service_id__niew: z.string().exactOptional(),
      service_id__isw: z.string().exactOptional(),
      service_id__nisw: z.string().exactOptional(),
      service_id__ie: z.string().exactOptional(),
      service_id__nie: z.string().exactOptional(),
      service_id__empty: z.string().exactOptional(),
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
      provider_id__n: z.string().exactOptional(),
      provider__n: z.string().exactOptional(),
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
      results: z.array(ProviderNetworkSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCircuitsProviderNetworks = os
  .route({
    method: 'POST',
    path: '/circuits/provider-networks/',
    tags: ['circuits'],
    successStatus: 201,
  })
  .input(WritableProviderNetworkSchema)
  .output(ProviderNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsProviderNetworks = os
  .route({ method: 'PUT', path: '/circuits/provider-networks/', tags: ['circuits'] })
  .input(WritableProviderNetworkSchema)
  .output(ProviderNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsProviderNetworks = os
  .route({
    method: 'DELETE',
    path: '/circuits/provider-networks/',
    tags: ['circuits'],
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsProviderNetworks = os
  .route({ method: 'PATCH', path: '/circuits/provider-networks/', tags: ['circuits'] })
  .input(WritableProviderNetworkSchema)
  .output(ProviderNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsProviderNetworksId = os
  .route({ method: 'GET', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(ProviderNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsProviderNetworksId = os
  .route({ method: 'PUT', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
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
      provider: z.int(),
      service_id: z.string().max(100).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ProviderNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsProviderNetworksId = os
  .route({
    method: 'DELETE',
    path: '/circuits/provider-networks/{id}/',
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

export const patchCircuitsProviderNetworksId = os
  .route({ method: 'PATCH', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      comments: z.string().exactOptional(),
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
      provider: z.int(),
      service_id: z.string().max(100).exactOptional(),
      tags: z.array(NestedTagSchema).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .output(ProviderNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsProviders = os
  .route({ method: 'GET', path: '/circuits/providers/', tags: ['circuits'] })
  .input(
    z.object({
      id: z.string().exactOptional(),
      name: z.string().exactOptional(),
      slug: z.string().exactOptional(),
      account: z.string().exactOptional(),
      created: z.string().exactOptional(),
      last_updated: z.string().exactOptional(),
      q: z.string().exactOptional(),
      tag: z.string().exactOptional(),
      contact: z.string().exactOptional(),
      contact_role: z.string().exactOptional(),
      contact_group: z.string().exactOptional(),
      region_id: z.string().exactOptional(),
      region: z.string().exactOptional(),
      site_group_id: z.string().exactOptional(),
      site_group: z.string().exactOptional(),
      site_id: z.string().exactOptional(),
      site: z.string().exactOptional(),
      asn_id: z.string().exactOptional(),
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
      account__n: z.string().exactOptional(),
      account__ic: z.string().exactOptional(),
      account__nic: z.string().exactOptional(),
      account__iew: z.string().exactOptional(),
      account__niew: z.string().exactOptional(),
      account__isw: z.string().exactOptional(),
      account__nisw: z.string().exactOptional(),
      account__ie: z.string().exactOptional(),
      account__nie: z.string().exactOptional(),
      account__empty: z.string().exactOptional(),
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
      region_id__n: z.string().exactOptional(),
      region__n: z.string().exactOptional(),
      site_group_id__n: z.string().exactOptional(),
      site_group__n: z.string().exactOptional(),
      site_id__n: z.string().exactOptional(),
      site__n: z.string().exactOptional(),
      asn_id__n: z.string().exactOptional(),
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
      results: z.array(ProviderSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCircuitsProviders = os
  .route({ method: 'POST', path: '/circuits/providers/', tags: ['circuits'], successStatus: 201 })
  .input(WritableProviderSchema)
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsProviders = os
  .route({ method: 'PUT', path: '/circuits/providers/', tags: ['circuits'] })
  .input(WritableProviderSchema)
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCircuitsProviders = os
  .route({ method: 'DELETE', path: '/circuits/providers/', tags: ['circuits'], successStatus: 204 })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsProviders = os
  .route({ method: 'PATCH', path: '/circuits/providers/', tags: ['circuits'] })
  .input(WritableProviderSchema)
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsProvidersId = os
  .route({ method: 'GET', path: '/circuits/providers/{id}/', tags: ['circuits'] })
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
      asns: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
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
      asns: z
        .array(z.int())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      circuit_count: z.int().meta({ readOnly: true }).exactOptional(),
      comments: z.string().exactOptional(),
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
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
