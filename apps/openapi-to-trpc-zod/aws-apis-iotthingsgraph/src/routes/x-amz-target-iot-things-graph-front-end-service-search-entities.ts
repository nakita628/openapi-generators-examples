import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EntityFiltersSchema,
  EntityTypesSchema,
  SearchEntitiesResponseSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchEntitiesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchEntities: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
