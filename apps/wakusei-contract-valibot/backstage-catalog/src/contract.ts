import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.pipe(
        v.strictObject({
          authorizationToken: v.optional(v.string()),
          entityRef: v.pipe(
            v.string(),
            v.description('The reference to a single entity that should be refreshed'),
          ),
        }),
        v.description('Options for requesting a refresh of entities in the catalog.'),
      ),
    ),
  getEntities: oc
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
    .output(v.array(EntitySchema)),
  getEntitiesByUidUid: oc
    .route({
      method: 'GET',
      path: '/entities/by-uid/{uid}',
      tags: ['Entity'],
      description: 'Get a single entity by the UID.',
      successDescription: 'Ok',
    })
    .input(v.object({ uid: v.string() }))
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
    .input(v.object({ uid: v.string() })),
  getEntitiesByNameKindNamespaceName: oc
    .route({
      method: 'GET',
      path: '/entities/by-name/{kind}/{namespace}/{name}',
      tags: ['Entity'],
      description: 'Get an entity by an entity ref.',
      successDescription: 'Ok',
    })
    .input(v.object({ kind: v.string(), namespace: v.string(), name: v.string() }))
    .output(EntitySchema),
  getEntitiesByNameKindNamespaceNameAncestry: oc
    .route({
      method: 'GET',
      path: '/entities/by-name/{kind}/{namespace}/{name}/ancestry',
      tags: ['Entity'],
      description: "Get an entity's ancestry by entity ref.",
      successDescription: 'Ok',
    })
    .input(v.object({ kind: v.string(), namespace: v.string(), name: v.string() }))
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
      v.object({
        facet: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
    .input(v.object({ facets: v.array(v.string()), query: v.optional(JsonObjectSchema) }))
    .output(EntityFacetsResponseSchema),
  getLocations: oc
    .route({
      method: 'GET',
      path: '/locations',
      tags: ['Locations'],
      description: 'Get all locations',
      successDescription: 'Ok',
    })
    .output(v.array(v.object({ data: LocationSchema }))),
  postLocations: oc
    .route({
      method: 'POST',
      path: '/locations',
      tags: ['Locations'],
      description: 'Create a location for a given target.',
      successStatus: 201,
    })
    .input(
      v.object({
        dryRun: v.optional(v.string()),
        onConflict: v.optional(v.picklist(['refresh', 'reject'])),
        target: v.string(),
        type: v.string(),
      }),
    )
    .output(
      v.object({
        exists: v.optional(v.boolean()),
        entities: v.array(EntitySchema),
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
    .input(v.partial(v.object({ cursor: v.string(), limit: v.number(), query: JsonObjectSchema })))
    .output(LocationsQueryResponseSchema),
  getLocationsId: oc
    .route({
      method: 'GET',
      path: '/locations/{id}',
      tags: ['Locations'],
      description: 'Get a location by id.',
      successDescription: 'Ok',
    })
    .input(v.object({ id: v.string() }))
    .output(LocationSchema),
  putLocationsId: oc
    .route({
      method: 'PUT',
      path: '/locations/{id}',
      tags: ['Locations'],
      description: 'Update the type and target of an existing location by id.',
      successDescription: 'Ok',
    })
    .input(v.object({ id: v.string(), type: v.string(), target: v.string() }))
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
    .input(v.object({ id: v.string() })),
  getLocationsByEntityKindNamespaceName: oc
    .route({
      method: 'GET',
      path: '/locations/by-entity/{kind}/{namespace}/{name}',
      tags: ['Locations'],
      description: 'Get a location for entity.',
      successDescription: 'Ok',
    })
    .input(v.object({ kind: v.string(), namespace: v.string(), name: v.string() }))
    .output(LocationSchema),
  postAnalyzeLocation: oc
    .route({
      method: 'POST',
      path: '/analyze-location',
      tags: ['Locations'],
      description: 'Validate a given location.',
      successDescription: 'Ok',
    })
    .input(v.object({ catalogFileName: v.optional(v.string()), location: LocationInputSchema }))
    .output(AnalyzeLocationResponseSchema),
  postValidateEntity: oc
    .route({
      method: 'POST',
      path: '/validate-entity',
      tags: ['Entity'],
      description: 'Validate that a passed in entity has no errors in schema.',
      successDescription: 'Ok',
    })
    .input(v.object({ location: v.string(), entity: v.record(v.string(), v.any()) })),
}
