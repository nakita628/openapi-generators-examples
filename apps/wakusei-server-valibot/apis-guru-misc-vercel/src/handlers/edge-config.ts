import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ teamId: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.object({
        createdAt: v.optional(v.nullable(v.number())),
        creator: v.optional(v.string()),
        domain: v.optional(v.string()),
        id: v.optional(v.string()),
        itemCount: v.number(),
        name: v.optional(v.string()),
        recordType: v.optional(
          v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
        ),
        sizeInBytes: v.number(),
        ttl: v.optional(v.number()),
        type: v.optional(v.picklist(['record', 'record-sys'])),
        value: v.optional(v.string()),
      }),
      v.description('List of all edge configs.'),
    ),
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
    v.object({
      teamId: v.optional(v.string()),
      items: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.union([
              v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
              v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
            ]),
          ),
          v.check((input) =>
            Object.keys(input).every((key) => new RegExp('^[\\\\w-]+$').test(key)),
          ),
        ),
      ),
      slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)),
    }),
  )
  .output(
    v.pipe(
      v.object({
        blocking: v.optional(v.boolean()),
        completedAt: v.optional(v.number()),
        conclusion: v.optional(
          v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
        ),
        createdAt: v.optional(v.number()),
        deploymentId: v.optional(v.string()),
        detailsUrl: v.optional(v.string()),
        externalId: v.optional(v.string()),
        id: v.optional(v.string()),
        integrationId: v.optional(v.string()),
        itemCount: v.number(),
        name: v.optional(v.string()),
        output: v.optional(
          v.partial(
            v.object({
              metrics: v.object({
                CLS: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                FCP: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                LCP: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                TBT: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                virtualExperienceScore: v.optional(
                  v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                ),
              }),
            }),
          ),
        ),
        path: v.optional(v.string()),
        rerequestable: v.optional(v.boolean()),
        sizeInBytes: v.number(),
        startedAt: v.optional(v.number()),
        status: v.optional(v.picklist(['registered', 'running', 'completed'])),
        updatedAt: v.optional(v.number()),
      }),
      v.description('An Edge Config'),
    ),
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
  .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.object({
        createdAt: v.optional(v.nullable(v.number())),
        creator: v.optional(v.string()),
        domain: v.optional(v.string()),
        id: v.optional(v.string()),
        itemCount: v.number(),
        name: v.optional(v.string()),
        recordType: v.optional(
          v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
        ),
        sizeInBytes: v.number(),
        ttl: v.optional(v.number()),
        type: v.optional(v.picklist(['record', 'record-sys'])),
        value: v.optional(v.string()),
      }),
      v.description('The EdgeConfig.'),
    ),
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
    v.object({
      edgeConfigId: v.string(),
      teamId: v.optional(v.string()),
      slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)),
    }),
  )
  .output(
    v.pipe(
      v.object({
        blocking: v.optional(v.boolean()),
        completedAt: v.optional(v.number()),
        conclusion: v.optional(
          v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
        ),
        createdAt: v.optional(v.number()),
        deploymentId: v.optional(v.string()),
        detailsUrl: v.optional(v.string()),
        externalId: v.optional(v.string()),
        id: v.optional(v.string()),
        integrationId: v.optional(v.string()),
        itemCount: v.number(),
        name: v.optional(v.string()),
        output: v.optional(
          v.partial(
            v.object({
              metrics: v.object({
                CLS: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                FCP: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                LCP: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                TBT: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                virtualExperienceScore: v.optional(
                  v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                ),
              }),
            }),
          ),
        ),
        path: v.optional(v.string()),
        rerequestable: v.optional(v.boolean()),
        sizeInBytes: v.number(),
        startedAt: v.optional(v.number()),
        status: v.optional(v.picklist(['registered', 'running', 'completed'])),
        updatedAt: v.optional(v.number()),
      }),
      v.description('An Edge Config'),
    ),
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
  .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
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
    v.object({
      edgeConfigId: v.string(),
      edgeConfigItemKey: v.string(),
      teamId: v.optional(v.string()),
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
  .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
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
    v.object({
      edgeConfigId: v.string(),
      teamId: v.optional(v.string()),
      items: v.array(
        v.union([
          v.object({
            key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
            operation: v.union([v.literal('create'), v.literal('update'), v.literal('upsert')]),
            value: v.union([
              v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
              v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
            ]),
          }),
          v.object({
            key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
            operation: v.literal('delete'),
          }),
        ]),
      ),
    }),
  )
  .output(v.object({ status: v.string() }))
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
    v.object({
      edgeConfigId: v.string(),
      teamId: v.optional(v.string()),
      label: v.pipe(v.string(), v.maxCodePoints(52)),
    }),
  )
  .output(v.object({ id: v.string(), token: v.string() }))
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
  .input(v.object({ edgeConfigId: v.string(), token: v.string(), teamId: v.optional(v.string()) }))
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
  .input(v.object({ edgeConfigId: v.string(), teamId: v.optional(v.string()) }))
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
    v.object({
      edgeConfigId: v.string(),
      teamId: v.optional(v.string()),
      tokens: v.array(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
