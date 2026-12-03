import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BundleIdListSchema,
  BundleOwnerSchema,
  DescribeWorkspaceBundlesResultSchema,
} from '../components'

export const postXAmzTargetWorkspacesServiceDescribeWorkspaceBundles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkspacesService.DescribeWorkspaceBundles',
    description:
      '<p>Retrieves a list that describes the available WorkSpace bundles.</p> <p>You can filter the results using either bundle ID or owner, but not both.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      'BundleIds?': type(BundleIdListSchema).and(
        type('unknown').describe(
          'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
        ),
      ),
      'Owner?': type(BundleOwnerSchema).and(
        type('unknown').describe(
          "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
        ),
      ),
    }),
  )
  .output(DescribeWorkspaceBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
