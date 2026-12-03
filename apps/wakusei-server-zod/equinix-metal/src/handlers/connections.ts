import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      connection_id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      connection_id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      contact_email: z.string().exactOptional(),
      description: z.string().exactOptional(),
      mode: InterconnectionModeSchema.exactOptional(),
      name: z.string().exactOptional(),
      redundancy: z
        .string()
        .meta({
          description:
            "Updating from 'redundant' to 'primary' will remove a secondary port, while updating from 'primary' to 'redundant' will add one.",
        })
        .exactOptional(),
      tags: z.array(z.string()).exactOptional(),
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
    z.object({
      connection_id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      connection_id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
  .input(z.object({ connection_id: z.uuid() }))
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
  .input(z.object({ connection_id: z.uuid() }))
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
    z.object({
      connection_id: z.uuid(),
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
    z.object({
      connection_id: z.uuid(),
      id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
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
    z.object({
      connection_id: z.uuid(),
      port_id: z.uuid(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ connection_id: z.uuid(), port_id: z.uuid() }))
  .output(VirtualCircuitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
