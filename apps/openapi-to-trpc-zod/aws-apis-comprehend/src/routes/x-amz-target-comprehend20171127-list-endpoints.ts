import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EndpointFilterSchema, ListEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListEndpointsRouter = t.router({
  postXAmzTargetComprehend20171127ListEndpoints: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            EndpointFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the endpoints that are returned. You can filter endpoints on their name, model, status, or the date and time that they were created. You can only set one filter at a time. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEndpointsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
