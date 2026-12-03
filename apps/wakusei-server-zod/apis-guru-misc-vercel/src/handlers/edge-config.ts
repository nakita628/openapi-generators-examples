import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ teamId: z.string().exactOptional() }))
  .output(
    z
      .object({
        createdAt: z.number().nullable().exactOptional(),
        creator: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        id: z.string().exactOptional(),
        itemCount: z.number(),
        name: z.string().exactOptional(),
        recordType: z
          .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
          .exactOptional(),
        sizeInBytes: z.number(),
        ttl: z.number().exactOptional(),
        type: z.enum(['record', 'record-sys']).exactOptional(),
        value: z.string().exactOptional(),
      })
      .meta({ description: 'List of all edge configs.' }),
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
    z.object({
      teamId: z.string().exactOptional(),
      items: z
        .record(
          z.string(),
          z.xor([
            z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
            z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
          ]),
        )
        .refine((val) => Object.keys(val).every((key) => new RegExp('^[\\\\w-]+$').test(key)))
        .exactOptional(),
      slug: z
        .string()
        .regex(/^[\\w-]+$/)
        .max(32),
    }),
  )
  .output(
    z
      .object({
        blocking: z.boolean().exactOptional(),
        completedAt: z.number().exactOptional(),
        conclusion: z
          .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
          .exactOptional(),
        createdAt: z.number().exactOptional(),
        deploymentId: z.string().exactOptional(),
        detailsUrl: z.string().exactOptional(),
        externalId: z.string().exactOptional(),
        id: z.string().exactOptional(),
        integrationId: z.string().exactOptional(),
        itemCount: z.number(),
        name: z.string().exactOptional(),
        output: z
          .object({
            metrics: z
              .object({
                CLS: z.object({
                  previousValue: z.number().exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z.number().nullable(),
                }),
                FCP: z.object({
                  previousValue: z.number().exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z.number().nullable(),
                }),
                LCP: z.object({
                  previousValue: z.number().exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z.number().nullable(),
                }),
                TBT: z.object({
                  previousValue: z.number().exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z.number().nullable(),
                }),
                virtualExperienceScore: z
                  .object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        path: z.string().exactOptional(),
        rerequestable: z.boolean().exactOptional(),
        sizeInBytes: z.number(),
        startedAt: z.number().exactOptional(),
        status: z.enum(['registered', 'running', 'completed']).exactOptional(),
        updatedAt: z.number().exactOptional(),
      })
      .meta({ description: 'An Edge Config' }),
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
  .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
  .output(
    z
      .object({
        createdAt: z.number().nullable().exactOptional(),
        creator: z.string().exactOptional(),
        domain: z.string().exactOptional(),
        id: z.string().exactOptional(),
        itemCount: z.number(),
        name: z.string().exactOptional(),
        recordType: z
          .enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])
          .exactOptional(),
        sizeInBytes: z.number(),
        ttl: z.number().exactOptional(),
        type: z.enum(['record', 'record-sys']).exactOptional(),
        value: z.string().exactOptional(),
      })
      .meta({ description: 'The EdgeConfig.' }),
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
    z.object({
      edgeConfigId: z.string(),
      teamId: z.string().exactOptional(),
      slug: z
        .string()
        .regex(/^[\\w-]+$/)
        .max(32),
    }),
  )
  .output(
    z
      .object({
        blocking: z.boolean().exactOptional(),
        completedAt: z.number().exactOptional(),
        conclusion: z
          .enum(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale'])
          .exactOptional(),
        createdAt: z.number().exactOptional(),
        deploymentId: z.string().exactOptional(),
        detailsUrl: z.string().exactOptional(),
        externalId: z.string().exactOptional(),
        id: z.string().exactOptional(),
        integrationId: z.string().exactOptional(),
        itemCount: z.number(),
        name: z.string().exactOptional(),
        output: z
          .object({
            metrics: z
              .object({
                CLS: z.object({
                  previousValue: z.number().exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z.number().nullable(),
                }),
                FCP: z.object({
                  previousValue: z.number().exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z.number().nullable(),
                }),
                LCP: z.object({
                  previousValue: z.number().exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z.number().nullable(),
                }),
                TBT: z.object({
                  previousValue: z.number().exactOptional(),
                  source: z.literal('web-vitals'),
                  value: z.number().nullable(),
                }),
                virtualExperienceScore: z
                  .object({
                    previousValue: z.number().exactOptional(),
                    source: z.literal('web-vitals'),
                    value: z.number().nullable(),
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        path: z.string().exactOptional(),
        rerequestable: z.boolean().exactOptional(),
        sizeInBytes: z.number(),
        startedAt: z.number().exactOptional(),
        status: z.enum(['registered', 'running', 'completed']).exactOptional(),
        updatedAt: z.number().exactOptional(),
      })
      .meta({ description: 'An Edge Config' }),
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
  .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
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
    z.object({
      edgeConfigId: z.string(),
      edgeConfigItemKey: z.string(),
      teamId: z.string().exactOptional(),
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
  .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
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
    z.object({
      edgeConfigId: z.string(),
      teamId: z.string().exactOptional(),
      items: z.array(
        z.xor([
          z.object({
            key: z
              .string()
              .regex(/^[\\w-]+$/)
              .max(256),
            operation: z.xor([z.literal('create'), z.literal('update'), z.literal('upsert')]),
            value: z.xor([
              z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})]),
              z.array(z.xor([z.string(), z.number(), z.boolean(), z.null(), z.object({})])),
            ]),
          }),
          z.object({
            key: z
              .string()
              .regex(/^[\\w-]+$/)
              .max(256),
            operation: z.literal('delete'),
          }),
        ]),
      ),
    }),
  )
  .output(z.object({ status: z.string() }))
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
    z.object({
      edgeConfigId: z.string(),
      teamId: z.string().exactOptional(),
      label: z.string().max(52),
    }),
  )
  .output(z.object({ id: z.string(), token: z.string() }))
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
  .input(
    z.object({ edgeConfigId: z.string(), token: z.string(), teamId: z.string().exactOptional() }),
  )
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
  .input(z.object({ edgeConfigId: z.string(), teamId: z.string().exactOptional() }))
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
    z.object({
      edgeConfigId: z.string(),
      teamId: z.string().exactOptional(),
      tokens: z.array(z.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
