import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EndpointFilterSchema, ListEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEndpointsRouter = t.router({
  postXAmzTargetComprehend20171127ListEndpoints: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            EndpointFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters the endpoints that are returned. You can filter endpoints on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
