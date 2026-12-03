import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AnalyzeLocationResponseSchema,
  EntitiesBatchResponseSchema,
  EntitiesQueryResponseSchema,
  EntityAncestryResponseSchema,
  EntityFacetsResponseSchema,
  EntitySchema,
  JsonObjectSchema,
  LocationInputSchema,
  LocationSchema,
  LocationsQueryResponseSchema,
} from './components'

export const contract = {
  postRefresh: oc
    .route({
      method: 'POST',
      path: '/refresh',
      tags: ['Entity'],
      description: 'Refresh the entity related to entityRef.',
      successDescription: 'Refreshed',
    })
    .input(
      type({
        'authorizationToken?': 'string',
        entityRef: type('string').describe(
          'The reference to a single entity that should be refreshed',
        ),
        '+': 'reject',
      }).describe('Options for requesting a refresh of entities in the catalog.'),
    ),
  getEntities: oc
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
    .output(type(EntitySchema).array()),
  getEntitiesByUidUid: oc
    .route({
      method: 'GET',
      path: '/entities/by-uid/{uid}',
      tags: ['Entity'],
      description: 'Get a single entity by the UID.',
      successDescription: 'Ok',
    })
    .input(type({ uid: type('string') }))
    .output(EntitySchema),
  deleteEntitiesByUidUid: oc
    .route({
      method: 'DELETE',
      path: '/entities/by-uid/{uid}',
      tags: ['Entity'],
      description: 'Delete a single entity by UID.',
      successStatus: 204,
      successDescription: 'Deleted successfully.',
    })
    .input(type({ uid: type('string') })),
  getEntitiesByNameKindNamespaceName: oc
    .route({
      method: 'GET',
      path: '/entities/by-name/{kind}/{namespace}/{name}',
      tags: ['Entity'],
      description: 'Get an entity by an entity ref.',
      successDescription: 'Ok',
    })
    .input(type({ kind: type('string'), namespace: type('string'), name: type('string') }))
    .output(EntitySchema),
  getEntitiesByNameKindNamespaceNameAncestry: oc
    .route({
      method: 'GET',
      path: '/entities/by-name/{kind}/{namespace}/{name}/ancestry',
      tags: ['Entity'],
      description: "Get an entity's ancestry by entity ref.",
      successDescription: 'Ok',
    })
    .input(type({ kind: type('string'), namespace: type('string'), name: type('string') }))
    .output(EntityAncestryResponseSchema),
  postEntitiesByRefs: oc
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
    .output(EntitiesBatchResponseSchema),
  getEntitiesByQuery: oc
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
    .output(EntitiesQueryResponseSchema),
  postEntitiesByQuery: oc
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
    .output(EntitiesQueryResponseSchema),
  getEntityFacets: oc
    .route({
      method: 'GET',
      path: '/entity-facets',
      tags: ['Entity'],
      description: 'Get all entity facets that match the given filters.',
      successDescription: 'Ok',
    })
    .input(
      type({
        facet: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(EntityFacetsResponseSchema),
  postEntityFacets: oc
    .route({
      method: 'POST',
      path: '/entity-facets',
      tags: ['Entity'],
      description: 'Get entity facets using predicate-based filters.',
      successDescription: 'Ok',
    })
    .input(type({ facets: 'string[]', 'query?': JsonObjectSchema }))
    .output(EntityFacetsResponseSchema),
  getLocations: oc
    .route({
      method: 'GET',
      path: '/locations',
      tags: ['Locations'],
      description: 'Get all locations',
      successDescription: 'Ok',
    })
    .output(type(type({ data: LocationSchema })).array()),
  postLocations: oc
    .route({
      method: 'POST',
      path: '/locations',
      tags: ['Locations'],
      description: 'Create a location for a given target.',
      successStatus: 201,
    })
    .input(
      type({
        'dryRun?': type('string'),
        'onConflict?': type("'refresh' | 'reject'"),
        target: type('string'),
        type: type('string'),
      }),
    )
    .output(
      type({
        'exists?': 'boolean',
        entities: type(EntitySchema).array(),
        location: LocationSchema,
      }),
    ),
  postLocationsByQuery: oc
    .route({
      method: 'POST',
      path: '/locations/by-query',
      tags: ['Locations'],
      description: 'Query for locations',
      successDescription: 'Ok',
    })
    .input(type({ 'cursor?': 'string', 'limit?': 'number', 'query?': JsonObjectSchema }))
    .output(LocationsQueryResponseSchema),
  getLocationsId: oc
    .route({
      method: 'GET',
      path: '/locations/{id}',
      tags: ['Locations'],
      description: 'Get a location by id.',
      successDescription: 'Ok',
    })
    .input(type({ id: type('string') }))
    .output(LocationSchema),
  putLocationsId: oc
    .route({
      method: 'PUT',
      path: '/locations/{id}',
      tags: ['Locations'],
      description: 'Update the type and target of an existing location by id.',
      successDescription: 'Ok',
    })
    .input(type({ id: type('string'), type: type('string'), target: type('string') }))
    .output(LocationSchema),
  deleteLocationsId: oc
    .route({
      method: 'DELETE',
      path: '/locations/{id}',
      tags: ['Locations'],
      description: 'Delete a location by id.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(type({ id: type('string') })),
  getLocationsByEntityKindNamespaceName: oc
    .route({
      method: 'GET',
      path: '/locations/by-entity/{kind}/{namespace}/{name}',
      tags: ['Locations'],
      description: 'Get a location for entity.',
      successDescription: 'Ok',
    })
    .input(type({ kind: type('string'), namespace: type('string'), name: type('string') }))
    .output(LocationSchema),
  postAnalyzeLocation: oc
    .route({
      method: 'POST',
      path: '/analyze-location',
      tags: ['Locations'],
      description: 'Validate a given location.',
      successDescription: 'Ok',
    })
    .input(type({ 'catalogFileName?': 'string', location: LocationInputSchema }))
    .output(AnalyzeLocationResponseSchema),
  postValidateEntity: oc
    .route({
      method: 'POST',
      path: '/validate-entity',
      tags: ['Entity'],
      description: 'Validate that a passed in entity has no errors in schema.',
      successDescription: 'Ok',
    })
    .input(type({ location: 'string', entity: type({ '[string]': 'unknown' }) })),
}
