import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListNamespacesResponseSchema, NamespaceFiltersSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListNamespacesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListNamespaces: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            NamespaceFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A complex type that contains specifications for the namespaces that you want to list.</p> <p>If you specify more than one filter, a namespace must match all filters to be returned by <code>ListNamespaces</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListNamespacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
