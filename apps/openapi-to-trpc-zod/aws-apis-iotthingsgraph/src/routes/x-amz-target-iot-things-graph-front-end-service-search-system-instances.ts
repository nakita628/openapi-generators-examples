import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchSystemInstancesResponseSchema, SystemInstanceFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstancesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchSystemInstances: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            SystemInstanceFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Optional filter to apply to the search. Valid filters are <code>SYSTEM_TEMPLATE_ID</code>, <code>STATUS</code>, and <code>GREENGRASS_GROUP_NAME</code>.</p> <p>Multiple filters function as OR criteria in the query. Multiple values passed inside the filter function as AND criteria.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchSystemInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
