import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(NamespaceFiltersSchema).and(
        type('unknown').describe(
          '<p>A complex type that contains specifications for the namespaces that you want to list.</p> <p>If you specify more than one filter, a namespace must match all filters to be returned by <code>ListNamespaces</code>.</p>',
        ),
      ),
    }),
  )
  .output(ListNamespacesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
