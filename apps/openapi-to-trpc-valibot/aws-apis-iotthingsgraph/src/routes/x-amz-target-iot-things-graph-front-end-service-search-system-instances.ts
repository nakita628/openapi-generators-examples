import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SearchSystemInstancesResponseSchema, SystemInstanceFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstances: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.intersect([
            SystemInstanceFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(SearchSystemInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
