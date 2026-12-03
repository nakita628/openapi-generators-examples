import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListNamespacesResponseSchema, NamespaceFiltersSchema } from '../components'

export const postXAmzTargetRoute53AutoNamingV20170314ListNamespaces = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces',
    description:
      'Lists summary information about the namespaces that were created by the current Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          NamespaceFiltersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A complex type that contains specifications for the namespaces that you want to list.</p> <p>If you specify more than one filter, a namespace must match all filters to be returned by <code>ListNamespaces</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListNamespacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
