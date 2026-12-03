import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListServicesResponseSchema, ServiceFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListServicesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListServices: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            ServiceFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>A complex type that contains specifications for the namespaces that you want to list services for. </p> <p>If you specify more than one filter, an operation must match all filters to be returned by <code>ListServices</code>.</p>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListServicesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
