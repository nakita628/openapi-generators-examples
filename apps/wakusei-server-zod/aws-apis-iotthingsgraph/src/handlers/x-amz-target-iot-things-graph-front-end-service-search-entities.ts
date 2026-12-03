import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EntityFiltersSchema,
  EntityTypesSchema,
  SearchEntitiesResponseSchema,
  VersionSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchEntities = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchEntities',
    description:
      "Searches for entities of the specified type. You can search for entities in your namespace and the public namespace that you're tracking.",
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      entityTypes: z.intersection(
        EntityTypesSchema,
        z.any().meta({ description: 'The entity types for which to search.' }),
      ),
      filters: z
        .intersection(
          EntityFiltersSchema,
          z
            .any()
            .meta({
              description:
                '<p>Optional filter to apply to the search. Valid filters are <code>NAME</code> <code>NAMESPACE</code>, <code>SEMANTIC_TYPE_PATH</code> and <code>REFERENCED_ENTITY_ID</code>. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
            }),
        )
        .exactOptional(),
      namespaceVersion: z
        .intersection(
          VersionSchema,
          z
            .any()
            .meta({
              description:
                "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchEntitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
