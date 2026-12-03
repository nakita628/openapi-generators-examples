import { os } from '@orpc/server'
import * as z from 'zod'
import { ConnectionLogSchema, ConnectionSchema, ConnectionSourceSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get connections without a user',
    successDescription: 'connections',
  })
  .input(z.object({ expand: z.string().exactOptional() }))
  .output(
    z.object({
      connections: z.array(ConnectionSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsIdConnectionLogs = os
  .route({
    method: 'GET',
    path: '/connections/{id_connection}/logs',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get connection logs',
    description: 'Get logs about connections.<br><br>',
    successDescription: 'connectionlogs',
  })
  .input(
    z.object({
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
      min_date: z.iso.date().exactOptional(),
      max_date: z.iso.date().exactOptional(),
      period: z.string().exactOptional(),
      id_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id_connector: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      connector_uuid: z.string().exactOptional(),
      error: z.string().exactOptional(),
      id_source: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id_max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      connectionlogs: z.array(ConnectionLogSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectionsIdConnectionSources = os
  .route({
    method: 'GET',
    path: '/connections/{id_connection}/sources',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get connection sources',
    successDescription: 'sources',
  })
  .input(
    z.object({
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      sources: z.array(ConnectionSourceSchema),
      total: z.number().meta({ description: 'total number of results' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnectionsIdConnectionSourcesIdSource = os
  .route({
    method: 'POST',
    path: '/connections/{id_connection}/sources/{id_source}',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: '"',
    description:
      'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
    successDescription: 'Successful POST on ConnectionSource resource',
  })
  .input(
    z.object({
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_source: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      background: z.stringbool().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(ConnectionSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConnectionsIdConnectionSourcesIdSource = os
  .route({
    method: 'PUT',
    path: '/connections/{id_connection}/sources/{id_source}',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Update connection source',
    description:
      'This endpoint is used to enable a source or force a synchronization on it.<br><br>',
    successDescription: 'Successful PUT on ConnectionSource resource',
  })
  .input(
    z.object({
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_source: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      background: z.stringbool().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(ConnectionSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConnectionsIdConnectionSourcesIdSource = os
  .route({
    method: 'DELETE',
    path: '/connections/{id_connection}/sources/{id_source}',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Disable a connection source',
    description:
      'This will make it so the specified source will not be synchronized anymore.<br><br>',
    successDescription: 'Successful DELETE on ConnectionSource resource',
  })
  .input(
    z.object({
      id_connection: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id_source: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      expand: z.string().exactOptional(),
    }),
  )
  .output(ConnectionSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
