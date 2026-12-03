import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  EventListSchema,
  EventSchema,
  InterconnectionModeSchema,
  InterconnectionPortListSchema,
  InterconnectionPortSchema,
  InterconnectionSchema,
  VirtualCircuitListSchema,
  VirtualCircuitSchema,
} from '../components'

export const getConnectionsConnectionId = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}',
    tags: ['Interconnections'],
    summary: 'Get interconnection',
    description: 'Get the details of a interconnection',
    successDescription: 'ok',
  })
  .input(
    type({
      connection_id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(InterconnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsConnectionId = os
  .route({
    method: 'PUT',
    path: '/connections/{connection_id}',
    tags: ['Interconnections'],
    summary: 'Update interconnection',
    description: 'Update the details of a interconnection',
    successDescription: 'ok',
  })
  .input(
    type({
      connection_id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'contact_email?': type('string'),
      'description?': type('string'),
      'mode?': InterconnectionModeSchema,
      'name?': type('string'),
      'redundancy?': type('string').describe(
        "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
      ),
      'tags?': type('string[]'),
    }),
  )
  .output(InterconnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsConnectionId = os
  .route({
    method: 'DELETE',
    path: '/connections/{connection_id}',
    tags: ['Interconnections'],
    summary: 'Delete interconnection',
    description: 'Delete a interconnection, its associated ports and virtual circuits.',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(
    type({
      connection_id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(InterconnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionIdEvents = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}/events',
    tags: ['Events'],
    summary: 'Retrieve interconnection events',
    description: 'Returns a list of the interconnection events',
    successDescription: 'ok',
  })
  .input(
    type({
      connection_id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(EventListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionIdPorts = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}/ports',
    tags: ['Interconnections'],
    summary: "List a interconnection's ports",
    description: 'List the ports associated to an interconnection.',
    successDescription: 'ok',
  })
  .input(type({ connection_id: type('string.uuid') }))
  .output(InterconnectionPortListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionIdVirtualCircuits = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}/virtual-circuits',
    tags: ['Interconnections'],
    summary: "List a interconnection's virtual circuits",
    description:
      'List the virtual circuit record(s) associated with a particular interconnection id.',
    successDescription: 'ok',
  })
  .input(type({ connection_id: type('string.uuid') }))
  .output(VirtualCircuitListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionIdPortsId = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}/ports/{id}',
    tags: ['Interconnections'],
    summary: 'Get a interconnection port',
    description: 'Get the details of an interconnection port.',
    successDescription: 'ok',
  })
  .input(
    type({
      connection_id: type('string.uuid'),
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(InterconnectionPortSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionIdPortsIdEvents = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}/ports/{id}/events',
    tags: ['Events'],
    summary: 'Retrieve interconnection port events',
    description: 'Returns a list of the interconnection port events',
    successDescription: 'ok',
  })
  .input(
    type({
      connection_id: type('string.uuid'),
      id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        ),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
    }),
  )
  .output(EventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsConnectionIdPortsPortIdVirtualCircuits = os
  .route({
    method: 'GET',
    path: '/connections/{connection_id}/ports/{port_id}/virtual-circuits',
    tags: ['Interconnections'],
    summary: "List a interconnection port's virtual circuits",
    description:
      'List the virtual circuit record(s) associatiated with a particular interconnection port.',
    successDescription: 'ok',
  })
  .input(
    type({
      connection_id: type('string.uuid'),
      port_id: type('string.uuid'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(VirtualCircuitListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectionsConnectionIdPortsPortIdVirtualCircuits = os
  .route({
    method: 'POST',
    path: '/connections/{connection_id}/ports/{port_id}/virtual-circuits',
    tags: ['Interconnections'],
    summary: 'Create a new Virtual Circuit',
    description:
      'Create a new Virtual Circuit on a Dedicated Port. To create a regular Virtual Circuit, specify a Virtual Network record and an NNI VLAN value. To create a VRF-based Virtual Circuit, specify the VRF ID and subnet, along with the NNI VLAN value.',
    successStatus: 201,
    successDescription: 'ok',
  })
  .input(type({ connection_id: type('string.uuid'), port_id: type('string.uuid') }))
  .output(VirtualCircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
