import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'id?': type('string'),
      'term_side?': type('string'),
      'port_speed?': type('string'),
      'upstream_speed?': type('string'),
      'xconnect_id?': type('string'),
      'description?': type('string'),
      'cable_end?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'cabled?': type('string'),
      'occupied?': type('string'),
      'circuit_id?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'provider_network_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'term_side__n?': type('string'),
      'port_speed__n?': type('string'),
      'port_speed__lte?': type('string'),
      'port_speed__lt?': type('string'),
      'port_speed__gte?': type('string'),
      'port_speed__gt?': type('string'),
      'upstream_speed__n?': type('string'),
      'upstream_speed__lte?': type('string'),
      'upstream_speed__lt?': type('string'),
      'upstream_speed__gte?': type('string'),
      'upstream_speed__gt?': type('string'),
      'xconnect_id__n?': type('string'),
      'xconnect_id__ic?': type('string'),
      'xconnect_id__nic?': type('string'),
      'xconnect_id__iew?': type('string'),
      'xconnect_id__niew?': type('string'),
      'xconnect_id__isw?': type('string'),
      'xconnect_id__nisw?': type('string'),
      'xconnect_id__ie?': type('string'),
      'xconnect_id__nie?': type('string'),
      'xconnect_id__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'cable_end__n?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'circuit_id__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'provider_network_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CircuitTerminationSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CircuitTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsCircuitTerminationsId = os
  .route({ method: 'PUT', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      circuit: type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'port_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'pp_info?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'provider_network?': type('number.integer | null'),
      'site?': type('number.integer | null'),
      'tags?': type(NestedTagSchema).array(),
      term_side: type("'A' | 'Z'"),
      'upstream_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
        'Upstream speed, if different from port speed',
      ),
      'url?': type('string.url'),
      'xconnect_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsCircuitTerminationsId = os
  .route({ method: 'PATCH', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_occupied?': type('boolean'),
      'cable?': NestedCableSchema,
      'cable_end?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      circuit: type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'link_peers?': type('string | null')
        .array()
        .describe('\nReturn the appropriate serializer for the link termination model.\n'),
      'link_peers_type?': type('string'),
      'mark_connected?': type('boolean').describe('Treat as if a cable is connected'),
      'port_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'pp_info?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'provider_network?': type('number.integer | null'),
      'site?': type('number.integer | null'),
      'tags?': type(NestedTagSchema).array(),
      term_side: type("'A' | 'Z'"),
      'upstream_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
        'Upstream speed, if different from port speed',
      ),
      'url?': type('string.url'),
      'xconnect_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CircuitTerminationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuitTypes = os
  .route({ method: 'GET', path: '/circuits/circuit-types/', tags: ['circuits'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CircuitTypeSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CircuitTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsCircuitTypesId = os
  .route({ method: 'PUT', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'circuit_count?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsCircuitTypesId = os
  .route({ method: 'PATCH', path: '/circuits/circuit-types/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'circuit_count?': type('number.integer'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(CircuitTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsCircuits = os
  .route({ method: 'GET', path: '/circuits/circuits/', tags: ['circuits'] })
  .input(
    type({
      'id?': type('string'),
      'cid?': type('string'),
      'description?': type('string'),
      'install_date?': type('string'),
      'termination_date?': type('string'),
      'commit_rate?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'provider_id?': type('string'),
      'provider?': type('string'),
      'provider_network_id?': type('string'),
      'type_id?': type('string'),
      'type?': type('string'),
      'status?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'cid__n?': type('string'),
      'cid__ic?': type('string'),
      'cid__nic?': type('string'),
      'cid__iew?': type('string'),
      'cid__niew?': type('string'),
      'cid__isw?': type('string'),
      'cid__nisw?': type('string'),
      'cid__ie?': type('string'),
      'cid__nie?': type('string'),
      'cid__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'install_date__n?': type('string'),
      'install_date__lte?': type('string'),
      'install_date__lt?': type('string'),
      'install_date__gte?': type('string'),
      'install_date__gt?': type('string'),
      'termination_date__n?': type('string'),
      'termination_date__lte?': type('string'),
      'termination_date__lt?': type('string'),
      'termination_date__gte?': type('string'),
      'termination_date__gt?': type('string'),
      'commit_rate__n?': type('string'),
      'commit_rate__lte?': type('string'),
      'commit_rate__lt?': type('string'),
      'commit_rate__gte?': type('string'),
      'commit_rate__gt?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'provider_id__n?': type('string'),
      'provider__n?': type('string'),
      'provider_network_id__n?': type('string'),
      'type_id__n?': type('string'),
      'type__n?': type('string'),
      'status__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(CircuitSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsCircuitsId = os
  .route({ method: 'PUT', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cid: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'comments?': type('string'),
      'commit_rate?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'install_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      provider: type('number.integer'),
      'status?': type(
        "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'termination_a?': type('number.integer | null'),
      'termination_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'termination_z?': type('number.integer | null'),
      type: type('number.integer'),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsCircuitsId = os
  .route({ method: 'PATCH', path: '/circuits/circuits/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cid: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'comments?': type('string'),
      'commit_rate?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'install_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      provider: type('number.integer'),
      'status?': type(
        "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
      ),
      'tags?': type(NestedTagSchema).array(),
      'tenant?': type('number.integer | null'),
      'termination_a?': type('number.integer | null'),
      'termination_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'termination_z?': type('number.integer | null'),
      type: type('number.integer'),
      'url?': type('string.url'),
    }),
  )
  .output(CircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsProviderNetworks = os
  .route({ method: 'GET', path: '/circuits/provider-networks/', tags: ['circuits'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'service_id?': type('string'),
      'description?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'provider_id?': type('string'),
      'provider?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'service_id__n?': type('string'),
      'service_id__ic?': type('string'),
      'service_id__nic?': type('string'),
      'service_id__iew?': type('string'),
      'service_id__niew?': type('string'),
      'service_id__isw?': type('string'),
      'service_id__nisw?': type('string'),
      'service_id__ie?': type('string'),
      'service_id__nie?': type('string'),
      'service_id__empty?': type('string'),
      'description__n?': type('string'),
      'description__ic?': type('string'),
      'description__nic?': type('string'),
      'description__iew?': type('string'),
      'description__niew?': type('string'),
      'description__isw?': type('string'),
      'description__nisw?': type('string'),
      'description__ie?': type('string'),
      'description__nie?': type('string'),
      'description__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'provider_id__n?': type('string'),
      'provider__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ProviderNetworkSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProviderNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsProviderNetworksId = os
  .route({ method: 'PUT', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      provider: type('number.integer'),
      'service_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsProviderNetworksId = os
  .route({ method: 'PATCH', path: '/circuits/provider-networks/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      provider: type('number.integer'),
      'service_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ProviderNetworkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCircuitsProviders = os
  .route({ method: 'GET', path: '/circuits/providers/', tags: ['circuits'] })
  .input(
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'account?': type('string'),
      'created?': type('string'),
      'last_updated?': type('string'),
      'q?': type('string'),
      'tag?': type('string'),
      'contact?': type('string'),
      'contact_role?': type('string'),
      'contact_group?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_group_id?': type('string'),
      'site_group?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'asn_id?': type('string'),
      'id__n?': type('string'),
      'id__lte?': type('string'),
      'id__lt?': type('string'),
      'id__gte?': type('string'),
      'id__gt?': type('string'),
      'name__n?': type('string'),
      'name__ic?': type('string'),
      'name__nic?': type('string'),
      'name__iew?': type('string'),
      'name__niew?': type('string'),
      'name__isw?': type('string'),
      'name__nisw?': type('string'),
      'name__ie?': type('string'),
      'name__nie?': type('string'),
      'name__empty?': type('string'),
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'slug__empty?': type('string'),
      'account__n?': type('string'),
      'account__ic?': type('string'),
      'account__nic?': type('string'),
      'account__iew?': type('string'),
      'account__niew?': type('string'),
      'account__isw?': type('string'),
      'account__nisw?': type('string'),
      'account__ie?': type('string'),
      'account__nie?': type('string'),
      'account__empty?': type('string'),
      'created__n?': type('string'),
      'created__lte?': type('string'),
      'created__lt?': type('string'),
      'created__gte?': type('string'),
      'created__gt?': type('string'),
      'last_updated__n?': type('string'),
      'last_updated__lte?': type('string'),
      'last_updated__lt?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__gt?': type('string'),
      'tag__n?': type('string'),
      'contact__n?': type('string'),
      'contact_role__n?': type('string'),
      'contact_group__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_group_id__n?': type('string'),
      'site_group__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'asn_id__n?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      count: 'number.integer',
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      results: type(ProviderSchema).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCircuitsProvidersId = os
  .route({ method: 'PUT', path: '/circuits/providers/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'account?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'asns?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'circuit_count?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCircuitsProvidersId = os
  .route({ method: 'PATCH', path: '/circuits/providers/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'account?': type('string').narrow(
        (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
      ),
      'asns?': type('number.integer[]').narrow(
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ),
      'circuit_count?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'display?': type('string'),
      'last_updated?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      'tags?': type(NestedTagSchema).array(),
      'url?': type('string.url'),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
