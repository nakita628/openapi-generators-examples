import { os } from '@orpc/server'
import * as v from 'valibot'
import { ConnectionLogSchema, ConnectionSchema, ConnectionSourceSchema } from '../components'

export const getConnections = os
  .route({
    method: 'GET',
    path: '/connections',
    tags: ['Connections', 'Banks', 'Providers'],
    summary: 'Get connections without a user',
    successDescription: 'connections',
  })
  .input(v.object({ expand: v.optional(v.string()) }))
  .output(
    v.object({
      connections: v.array(ConnectionSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    v.object({
      id_connection: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
      min_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      max_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      period: v.optional(v.string()),
      id_user: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      id_connector: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      connector_uuid: v.optional(v.string()),
      error: v.optional(v.string()),
      id_source: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      id_max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      connectionlogs: v.array(ConnectionLogSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    v.object({
      id_connection: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      sources: v.array(ConnectionSourceSchema),
      total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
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
    v.object({
      id_connection: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id_source: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      background: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_connection: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id_source: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      background: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      expand: v.optional(v.string()),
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
    v.object({
      id_connection: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      id_source: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      expand: v.optional(v.string()),
    }),
  )
  .output(ConnectionSourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
