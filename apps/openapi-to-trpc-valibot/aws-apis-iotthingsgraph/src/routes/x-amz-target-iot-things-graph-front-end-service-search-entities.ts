import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        entityTypes: v.intersect([
          EntityTypesSchema,
          v.pipe(v.any(), v.description('The entity types for which to search.')),
        ]),
        filters: v.optional(
          v.intersect([
            EntityFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Optional filter to apply to the search. Valid filters are <code>NAME</code> <code>NAMESPACE</code>, <code>SEMANTIC_TYPE_PATH</code> and <code>REFERENCED_ENTITY_ID</code>. <code>REFERENCED_ENTITY_ID</code> filters on entities that are used by the entity in the result set. For example, you can filter on the ID of a property that is used in a state.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
              ),
            ),
          ]),
        ),
        namespaceVersion: v.optional(
          v.intersect([
            VersionSchema,
            v.pipe(
              v.any(),
              v.description(
                "The version of the user's namespace. Defaults to the latest version of the user's namespace.",
              ),
            ),
          ]),
        ),
      }),
    )
    .output(SearchEntitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
