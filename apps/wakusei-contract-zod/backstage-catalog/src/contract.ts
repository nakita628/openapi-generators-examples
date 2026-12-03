import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z
        .strictObject({
          authorizationToken: z.string().exactOptional(),
          entityRef: z
            .string()
            .meta({ description: 'The reference to a single entity that should be refreshed' }),
        })
        .meta({ description: 'Options for requesting a refresh of entities in the catalog.' }),
    ),
  getEntities: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(z.array(EntitySchema)),
  getEntitiesByUidUid: oc
    .route({
      method: 'GET',
      path: '/entities/by-uid/{uid}',
      tags: ['Entity'],
      description: 'Get a single entity by the UID.',
      successDescription: 'Ok',
    })
    .input(z.object({ uid: z.string() }))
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
    .input(z.object({ uid: z.string() })),
  getEntitiesByNameKindNamespaceName: oc
    .route({
      method: 'GET',
      path: '/entities/by-name/{kind}/{namespace}/{name}',
      tags: ['Entity'],
      description: 'Get an entity by an entity ref.',
      successDescription: 'Ok',
    })
    .input(z.object({ kind: z.string(), namespace: z.string(), name: z.string() }))
    .output(EntitySchema),
  getEntitiesByNameKindNamespaceNameAncestry: oc
    .route({
      method: 'GET',
      path: '/entities/by-name/{kind}/{namespace}/{name}/ancestry',
      tags: ['Entity'],
      description: "Get an entity's ancestry by entity ref.",
      successDescription: 'Ok',
    })
    .input(z.object({ kind: z.string(), namespace: z.string(), name: z.string() }))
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        facet: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .input(z.object({ facets: z.array(z.string()), query: JsonObjectSchema.exactOptional() }))
    .output(EntityFacetsResponseSchema),
  getLocations: oc
    .route({
      method: 'GET',
      path: '/locations',
      tags: ['Locations'],
      description: 'Get all locations',
      successDescription: 'Ok',
    })
    .output(z.array(z.object({ data: LocationSchema }))),
  postLocations: oc
    .route({
      method: 'POST',
      path: '/locations',
      tags: ['Locations'],
      description: 'Create a location for a given target.',
      successStatus: 201,
    })
    .input(
      z.object({
        dryRun: z.string().exactOptional(),
        onConflict: z.enum(['refresh', 'reject']).exactOptional(),
        target: z.string(),
        type: z.string(),
      }),
    )
    .output(
      z.object({
        exists: z.boolean().exactOptional(),
        entities: z.array(EntitySchema),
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
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        limit: z.number().exactOptional(),
        query: JsonObjectSchema.exactOptional(),
      }),
    )
    .output(LocationsQueryResponseSchema),
  getLocationsId: oc
    .route({
      method: 'GET',
      path: '/locations/{id}',
      tags: ['Locations'],
      description: 'Get a location by id.',
      successDescription: 'Ok',
    })
    .input(z.object({ id: z.string() }))
    .output(LocationSchema),
  putLocationsId: oc
    .route({
      method: 'PUT',
      path: '/locations/{id}',
      tags: ['Locations'],
      description: 'Update the type and target of an existing location by id.',
      successDescription: 'Ok',
    })
    .input(z.object({ id: z.string(), type: z.string(), target: z.string() }))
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
    .input(z.object({ id: z.string() })),
  getLocationsByEntityKindNamespaceName: oc
    .route({
      method: 'GET',
      path: '/locations/by-entity/{kind}/{namespace}/{name}',
      tags: ['Locations'],
      description: 'Get a location for entity.',
      successDescription: 'Ok',
    })
    .input(z.object({ kind: z.string(), namespace: z.string(), name: z.string() }))
    .output(LocationSchema),
  postAnalyzeLocation: oc
    .route({
      method: 'POST',
      path: '/analyze-location',
      tags: ['Locations'],
      description: 'Validate a given location.',
      successDescription: 'Ok',
    })
    .input(z.object({ catalogFileName: z.string().exactOptional(), location: LocationInputSchema }))
    .output(AnalyzeLocationResponseSchema),
  postValidateEntity: oc
    .route({
      method: 'POST',
      path: '/validate-entity',
      tags: ['Entity'],
      description: 'Validate that a passed in entity has no errors in schema.',
      successDescription: 'Ok',
    })
    .input(z.object({ location: z.string(), entity: z.record(z.string(), z.any()) })),
}
