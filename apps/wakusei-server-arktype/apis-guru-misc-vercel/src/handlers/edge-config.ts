import { os } from '@orpc/server'
import { type } from 'arktype'
import { EdgeConfigItemSchema, EdgeConfigTokenSchema } from '../components'

export const getEdgeConfig = os
  .route({
    method: 'GET',
    path: '/edge-config',
    tags: ['edge-config'],
    summary: 'Get Edge Configs',
    description: 'Returns all Edge Configs.',
    successDescription: 'List of all edge configs.',
  })
  .input(type({ 'teamId?': type('string') }))
  .output(
    type({
      'createdAt?': 'number | null',
      'creator?': 'string',
      'domain?': 'string',
      'id?': 'string',
      itemCount: 'number',
      'name?': 'string',
      'recordType?': "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      sizeInBytes: 'number',
      'ttl?': 'number',
      'type?': "'record' | 'record-sys'",
      'value?': 'string',
    }).describe('List of all edge configs.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeConfig = os
  .route({
    method: 'POST',
    path: '/edge-config',
    tags: ['edge-config'],
    summary: 'Create an Edge Config',
    description: 'Creates an Edge Config.',
    successStatus: 201,
  })
  .input(
    type({
      'teamId?': type('string'),
      'items?': type({
        '[string]': type(
          type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
        ).or(
          type(
            type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
          ).array(),
        ),
      }).narrow((data) => Object.keys(data).every((key) => new RegExp('^[\\\\w-]+$').test(key))),
      slug: type('string')
        .and(/^[\\w-]+$/)
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    }),
  )
  .output(
    type({
      'blocking?': 'boolean',
      'completedAt?': 'number',
      'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
      'createdAt?': 'number',
      'deploymentId?': 'string',
      'detailsUrl?': 'string',
      'externalId?': 'string',
      'id?': 'string',
      'integrationId?': 'string',
      itemCount: 'number',
      'name?': 'string',
      'output?': type({
        'metrics?': type({
          CLS: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          FCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          LCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          TBT: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          'virtualExperienceScore?': type({
            'previousValue?': 'number',
            source: "'web-vitals'",
            value: 'number | null',
          }),
        }),
      }),
      'path?': 'string',
      'rerequestable?': 'boolean',
      sizeInBytes: 'number',
      'startedAt?': 'number',
      'status?': "'registered' | 'running' | 'completed'",
      'updatedAt?': 'number',
    }).describe('An Edge Config'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeConfigEdgeConfigId = os
  .route({
    method: 'GET',
    path: '/edge-config/{edgeConfigId}',
    tags: ['edge-config'],
    summary: 'Get an Edge Config',
    description: 'Returns an Edge Config.',
    successDescription: 'The EdgeConfig.',
  })
  .input(type({ edgeConfigId: type('string'), 'teamId?': type('string') }))
  .output(
    type({
      'createdAt?': 'number | null',
      'creator?': 'string',
      'domain?': 'string',
      'id?': 'string',
      itemCount: 'number',
      'name?': 'string',
      'recordType?': "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      sizeInBytes: 'number',
      'ttl?': 'number',
      'type?': "'record' | 'record-sys'",
      'value?': 'string',
    }).describe('The EdgeConfig.'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEdgeConfigEdgeConfigId = os
  .route({
    method: 'PUT',
    path: '/edge-config/{edgeConfigId}',
    tags: ['edge-config'],
    summary: 'Update an Edge Config',
    description: 'Updates an Edge Config.',
  })
  .input(
    type({
      edgeConfigId: type('string'),
      'teamId?': type('string'),
      slug: type('string')
        .and(/^[\\w-]+$/)
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    }),
  )
  .output(
    type({
      'blocking?': 'boolean',
      'completedAt?': 'number',
      'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
      'createdAt?': 'number',
      'deploymentId?': 'string',
      'detailsUrl?': 'string',
      'externalId?': 'string',
      'id?': 'string',
      'integrationId?': 'string',
      itemCount: 'number',
      'name?': 'string',
      'output?': type({
        'metrics?': type({
          CLS: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          FCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          LCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          TBT: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          'virtualExperienceScore?': type({
            'previousValue?': 'number',
            source: "'web-vitals'",
            value: 'number | null',
          }),
        }),
      }),
      'path?': 'string',
      'rerequestable?': 'boolean',
      sizeInBytes: 'number',
      'startedAt?': 'number',
      'status?': "'registered' | 'running' | 'completed'",
      'updatedAt?': 'number',
    }).describe('An Edge Config'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEdgeConfigEdgeConfigId = os
  .route({
    method: 'DELETE',
    path: '/edge-config/{edgeConfigId}',
    tags: ['edge-config'],
    summary: 'Delete an Edge Config',
    description: 'Delete an Edge Config by id.',
    successStatus: 204,
  })
  .input(type({ edgeConfigId: type('string'), 'teamId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeConfigEdgeConfigIdItemEdgeConfigItemKey = os
  .route({
    method: 'GET',
    path: '/edge-config/{edgeConfigId}/item/{edgeConfigItemKey}',
    tags: ['edge-config'],
    summary: 'Get an Edge Config item',
    description: 'Returns a specific Edge Config Item.',
    successDescription: 'The EdgeConfig.',
  })
  .input(
    type({
      edgeConfigId: type('string'),
      edgeConfigItemKey: type('string'),
      'teamId?': type('string'),
    }),
  )
  .output(EdgeConfigItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeConfigEdgeConfigIdItems = os
  .route({
    method: 'GET',
    path: '/edge-config/{edgeConfigId}/items',
    tags: ['edge-config'],
    summary: 'Get Edge Config items',
    description: 'Returns all items of an Edge Config.',
    successDescription: 'The EdgeConfig.',
  })
  .input(type({ edgeConfigId: type('string'), 'teamId?': type('string') }))
  .output(EdgeConfigItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEdgeConfigEdgeConfigIdItems = os
  .route({
    method: 'PATCH',
    path: '/edge-config/{edgeConfigId}/items',
    tags: ['edge-config'],
    summary: 'Update Edge Config items in batch',
    description: 'Update multiple Edge Config Items in batch.',
  })
  .input(
    type({
      edgeConfigId: type('string'),
      'teamId?': type('string'),
      items: type(
        type(
          type({
            key: type('string')
              .and(/^[\\w-]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            operation: "'create' | 'update' | 'upsert'",
            value: type(
              type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
            ).or(
              type(
                type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
              ).array(),
            ),
          }),
        ).or(
          type({
            key: type('string')
              .and(/^[\\w-]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            operation: "'delete'",
          }),
        ),
      ).array(),
    }),
  )
  .output(type({ status: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEdgeConfigEdgeConfigIdToken = os
  .route({
    method: 'POST',
    path: '/edge-config/{edgeConfigId}/token',
    tags: ['edge-config'],
    summary: 'Create an Edge Config token',
    description: 'Adds a token to an existing Edge Config.',
    successStatus: 201,
  })
  .input(
    type({
      edgeConfigId: type('string'),
      'teamId?': type('string'),
      label: type('string').narrow(
        (data, ctx) => [...data].length <= 52 || ctx.mustBe('at most 52 characters'),
      ),
    }),
  )
  .output(type({ id: 'string', token: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeConfigEdgeConfigIdTokenToken = os
  .route({
    method: 'GET',
    path: '/edge-config/{edgeConfigId}/token/{token}',
    tags: ['edge-config'],
    summary: 'Get Edge Config token meta data',
    description: 'Return meta data about an Edge Config token.',
    successDescription: 'The EdgeConfig.',
  })
  .input(type({ edgeConfigId: type('string'), token: type('string'), 'teamId?': type('string') }))
  .output(EdgeConfigTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEdgeConfigEdgeConfigIdTokens = os
  .route({
    method: 'GET',
    path: '/edge-config/{edgeConfigId}/tokens',
    tags: ['edge-config'],
    summary: 'Get all tokens of an Edge Config',
    description: 'Returns all tokens of an Edge Config.',
    successDescription: 'The EdgeConfig.',
  })
  .input(type({ edgeConfigId: type('string'), 'teamId?': type('string') }))
  .output(EdgeConfigTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEdgeConfigEdgeConfigIdTokens = os
  .route({
    method: 'DELETE',
    path: '/edge-config/{edgeConfigId}/tokens',
    tags: ['edge-config'],
    summary: 'Delete one or more Edge Config tokens',
    description: 'Deletes one or more tokens of an existing Edge Config.',
    successStatus: 204,
  })
  .input(
    type({ edgeConfigId: type('string'), 'teamId?': type('string'), tokens: type('string[]') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
