import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'term_side?': type('string'),
      'port_speed?': type('string'),
      'upstream_speed?': type('string'),
      'xconnect_id?': type('string'),
      'q?': type('string'),
      'circuit_id?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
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
      'circuit_id__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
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

export const getCircuitsCircuitTerminationsId = os
  .route({
    method: 'GET',
    path: '/circuits/circuit-terminations/{id}/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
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

export const putCircuitsCircuitTerminationsId = os
  .route({ method: 'PUT', path: '/circuits/circuit-terminations/{id}/', tags: ['circuits'] })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cable?': NestedCableSchema,
      circuit: type('number.integer'),
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      port_speed: type('number.integer >= 0 & number.integer <= 2147483647'),
      'pp_info?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      site: type('number.integer'),
      term_side: type("'A' | 'Z'"),
      'upstream_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
        'Upstream speed, if different from port speed',
      ),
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
      'cable?': NestedCableSchema,
      circuit: type('number.integer'),
      'connected_endpoint?': type({ '[string]': 'string' }).describe(
        '\nReturn the appropriate serializer for the type of connected object.\n',
      ),
      'connected_endpoint_type?': type('string'),
      'connection_status?': type('false | true'),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      port_speed: type('number.integer >= 0 & number.integer <= 2147483647'),
      'pp_info?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      site: type('number.integer'),
      term_side: type("'A' | 'Z'"),
      'upstream_speed?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
        'Upstream speed, if different from port speed',
      ),
      'xconnect_id?': type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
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
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'q?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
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

export const getCircuitsCircuitTypesId = os
  .route({
    method: 'GET',
    path: '/circuits/circuit-types/{id}/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      'id?': type('string'),
      'cid?': type('string'),
      'install_date?': type('string'),
      'commit_rate?': type('string'),
      'tenant_group_id?': type('string'),
      'tenant_group?': type('string'),
      'tenant_id?': type('string'),
      'tenant?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'provider_id?': type('string'),
      'provider?': type('string'),
      'type_id?': type('string'),
      'type?': type('string'),
      'status?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'tag?': type('string'),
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
      'install_date__n?': type('string'),
      'install_date__lte?': type('string'),
      'install_date__lt?': type('string'),
      'install_date__gte?': type('string'),
      'install_date__gt?': type('string'),
      'commit_rate__n?': type('string'),
      'commit_rate__lte?': type('string'),
      'commit_rate__lt?': type('string'),
      'commit_rate__gte?': type('string'),
      'commit_rate__gt?': type('string'),
      'tenant_group_id__n?': type('string'),
      'tenant_group__n?': type('string'),
      'tenant_id__n?': type('string'),
      'tenant__n?': type('string'),
      'provider_id__n?': type('string'),
      'provider__n?': type('string'),
      'type_id__n?': type('string'),
      'type__n?': type('string'),
      'status__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'tag__n?': type('string'),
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

export const getCircuitsCircuitsId = os
  .route({
    method: 'GET',
    path: '/circuits/circuits/{id}/',
    tags: ['circuits'],
    description: 'Call to super to allow for caching',
  })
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
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'comments?': type('string'),
      'commit_rate?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'install_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      provider: type('number.integer'),
      'status?': type(
        "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'termination_a?': type('string'),
      'termination_z?': type('string'),
      type: type('number.integer'),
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
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'comments?': type('string'),
      'commit_rate?': type('number.integer >= 0 & number.integer <= 2147483647 | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'description?': type('string').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      'install_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      provider: type('number.integer'),
      'status?': type(
        "'planned' | 'provisioning' | 'active' | 'offline' | 'deprovisioning' | 'decommissioned'",
      ),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'tenant?': type('number.integer | null'),
      'termination_a?': type('string'),
      'termination_z?': type('string'),
      type: type('number.integer'),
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
    type({
      'id?': type('string'),
      'name?': type('string'),
      'slug?': type('string'),
      'asn?': type('string'),
      'account?': type('string'),
      'created?': type('string'),
      'created__gte?': type('string'),
      'created__lte?': type('string'),
      'last_updated?': type('string'),
      'last_updated__gte?': type('string'),
      'last_updated__lte?': type('string'),
      'q?': type('string'),
      'region_id?': type('string'),
      'region?': type('string'),
      'site_id?': type('string'),
      'site?': type('string'),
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
      'slug__n?': type('string'),
      'slug__ic?': type('string'),
      'slug__nic?': type('string'),
      'slug__iew?': type('string'),
      'slug__niew?': type('string'),
      'slug__isw?': type('string'),
      'slug__nisw?': type('string'),
      'slug__ie?': type('string'),
      'slug__nie?': type('string'),
      'asn__n?': type('string'),
      'asn__lte?': type('string'),
      'asn__lt?': type('string'),
      'asn__gte?': type('string'),
      'asn__gt?': type('string'),
      'account__n?': type('string'),
      'account__ic?': type('string'),
      'account__nic?': type('string'),
      'account__iew?': type('string'),
      'account__niew?': type('string'),
      'account__isw?': type('string'),
      'account__nisw?': type('string'),
      'account__ie?': type('string'),
      'account__nie?': type('string'),
      'region_id__n?': type('string'),
      'region__n?': type('string'),
      'site_id__n?': type('string'),
      'site__n?': type('string'),
      'tag__n?': type('string'),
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
      'admin_contact?': type('string'),
      'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
        '32-bit autonomous system number',
      ),
      'circuit_count?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'noc_contact?': type('string'),
      'portal_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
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
      'admin_contact?': type('string'),
      'asn?': type('number.integer >= 1 & number.integer <= 4294967295 | null').describe(
        '32-bit autonomous system number',
      ),
      'circuit_count?': type('number.integer'),
      'comments?': type('string'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'custom_fields?': type({}),
      'last_updated?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'noc_contact?': type('string'),
      'portal_url?': type('string.url').narrow(
        (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
      ),
      slug: type('string')
        .and(/^[-a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'tags?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(ProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
