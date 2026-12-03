import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      after: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      order: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(EntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesByUidUid = os
  .route({
    method: 'GET',
    path: '/entities/by-uid/{uid}',
    tags: ['Entity'],
    description: 'Get a single entity by the UID.',
    successDescription: 'Ok',
  })
  .input(v.object({ uid: v.string() }))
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
  .input(v.object({ uid: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesByNameKindNamespaceName = os
  .route({
    method: 'GET',
    path: '/entities/by-name/{kind}/{namespace}/{name}',
    tags: ['Entity'],
    description: 'Get an entity by an entity ref.',
    successDescription: 'Ok',
  })
  .input(v.object({ kind: v.string(), namespace: v.string(), name: v.string() }))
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
  .input(v.object({ kind: v.string(), namespace: v.string(), name: v.string() }))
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
    v.object({
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      entityRefs: v.array(v.string()),
      fields: v.optional(v.array(v.string())),
      query: v.optional(JsonObjectSchema),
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      orderField: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.description('A two-item tuple of [field, order].'))),
        ),
      ),
      cursor: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      filter: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      totalItems: v.optional(v.picklist(['include', 'exclude'])),
      fullTextFilterTerm: v.optional(v.string()),
      fullTextFilterFields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.partial(
      v.object({
        cursor: v.string(),
        limit: v.number(),
        offset: v.number(),
        orderBy: v.array(v.object({ field: v.string(), order: v.picklist(['asc', 'desc']) })),
        fullTextFilter: v.partial(v.object({ term: v.string(), fields: v.array(v.string()) })),
        fields: v.array(v.string()),
        totalItems: v.pipe(
          v.picklist(['include', 'exclude']),
          v.description(
            "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
          ),
        ),
        query: JsonObjectSchema,
      }),
    ),
  )
  .output(EntitiesQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
