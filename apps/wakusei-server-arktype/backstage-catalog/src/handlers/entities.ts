import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'after?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'order?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(EntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesByUidUid = os
  .route({
    method: 'GET',
    path: '/entities/by-uid/{uid}',
    tags: ['Entity'],
    description: 'Get a single entity by the UID.',
    successDescription: 'Ok',
  })
  .input(type({ uid: type('string') }))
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
  .input(type({ uid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEntitiesByNameKindNamespaceName = os
  .route({
    method: 'GET',
    path: '/entities/by-name/{kind}/{namespace}/{name}',
    tags: ['Entity'],
    description: 'Get an entity by an entity ref.',
    successDescription: 'Ok',
  })
  .input(type({ kind: type('string'), namespace: type('string'), name: type('string') }))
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
  .input(type({ kind: type('string'), namespace: type('string'), name: type('string') }))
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
    type({
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      entityRefs: type('string[]'),
      'fields?': type('string[]'),
      'query?': JsonObjectSchema,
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
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'orderField?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').describe('A two-item tuple of [field, order].')).array(),
      ),
      'cursor?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'totalItems?': type("'include' | 'exclude'"),
      'fullTextFilterTerm?': type('string'),
      'fullTextFilterFields?': type('unknown').pipe(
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
    type({
      'cursor?': 'string',
      'limit?': 'number',
      'offset?': 'number',
      'orderBy?': type(type({ field: 'string', order: "'asc' | 'desc'" })).array(),
      'fullTextFilter?': type({ 'term?': 'string', 'fields?': 'string[]' }),
      'fields?': 'string[]',
      'totalItems?': type("'include' | 'exclude'").describe(
        "Controls whether the response's `totalItems` field is\ncomputed. Pass `exclude` to skip the count when the caller\ndoesn't need it. Defaults to `include`.\n",
      ),
      'query?': JsonObjectSchema,
    }),
  )
  .output(EntitiesQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
