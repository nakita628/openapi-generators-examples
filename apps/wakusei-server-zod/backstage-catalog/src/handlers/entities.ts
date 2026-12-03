import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EntitiesBatchResponseSchema,
  EntitiesQueryResponseSchema,
  EntityAncestryResponseSchema,
  EntitySchema,
  JsonObjectSchema,
} from '../components'

export const getEntities = os
  .route({
    method: 'GET',
    path: '/entities',
    tags: ['Entity'],
    description: 'Get all entities matching a given filter.',
  })
  .input(
    z.object({
      fields: z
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      after: z.string().min(1).exactOptional(),
      order: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(EntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesByUidUid = os
  .route({
    method: 'GET',
    path: '/entities/by-uid/{uid}',
    tags: ['Entity'],
    description: 'Get a single entity by the UID.',
    successDescription: 'Ok',
  })
  .input(z.object({ uid: z.string() }))
  .output(EntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEntitiesByUidUid = os
  .route({
    method: 'DELETE',
    path: '/entities/by-uid/{uid}',
    tags: ['Entity'],
    description: 'Delete a single entity by UID.',
    successStatus: 204,
    successDescription: 'Deleted successfully.',
  })
  .input(z.object({ uid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesByNameKindNamespaceName = os
  .route({
    method: 'GET',
    path: '/entities/by-name/{kind}/{namespace}/{name}',
    tags: ['Entity'],
    description: 'Get an entity by an entity ref.',
    successDescription: 'Ok',
  })
  .input(z.object({ kind: z.string(), namespace: z.string(), name: z.string() }))
  .output(EntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesByNameKindNamespaceNameAncestry = os
  .route({
    method: 'GET',
    path: '/entities/by-name/{kind}/{namespace}/{name}/ancestry',
    tags: ['Entity'],
    description: "Get an entity's ancestry by entity ref.",
    successDescription: 'Ok',
  })
  .input(z.object({ kind: z.string(), namespace: z.string(), name: z.string() }))
  .output(EntityAncestryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEntitiesByRefs = os
  .route({
    method: 'POST',
    path: '/entities/by-refs',
    tags: ['Entity'],
    description: 'Get a batch set of entities given an array of entityRefs.',
    successDescription: 'Ok',
  })
  .input(
    z.object({
      filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      entityRefs: z.array(z.string()),
      fields: z.array(z.string()).exactOptional(),
      query: JsonObjectSchema.exactOptional(),
    }),
  )
  .output(EntitiesBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesByQuery = os
  .route({
    method: 'GET',
    path: '/entities/by-query',
    tags: ['Entity'],
    description: 'Search for entities by a given query.',
    successDescription: 'Ok',
  })
  .input(
    z.object({
      fields: z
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
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      orderField: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ description: 'A two-item tuple of [field, order].' })),
        )
        .exactOptional(),
      cursor: z.string().min(1).exactOptional(),
      filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      totalItems: z.enum(['include', 'exclude']).exactOptional(),
      fullTextFilterTerm: z.string().exactOptional(),
      fullTextFilterFields: z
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
  .output(EntitiesQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEntitiesByQuery = os
  .route({
    method: 'POST',
    path: '/entities/by-query',
    tags: ['Entity'],
    description: 'Query entities using predicate-based filters.',
    successDescription: 'Ok',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      limit: z.number().exactOptional(),
      offset: z.number().exactOptional(),
      orderBy: z
        .array(z.object({ field: z.string(), order: z.enum(['asc', 'desc']) }))
        .exactOptional(),
      fullTextFilter: z
        .object({ term: z.string().exactOptional(), fields: z.array(z.string()).exactOptional() })
        .exactOptional(),
      fields: z.array(z.string()).exactOptional(),
      totalItems: z
        .enum(['include', 'exclude'])
        .meta({
          description:
            "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
        })
        .exactOptional(),
      query: JsonObjectSchema.exactOptional(),
    }),
  )
  .output(EntitiesQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
