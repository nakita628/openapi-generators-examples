import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      NextToken: v.optional(v.string()),
      BundleIds: v.optional(
        v.intersect([
          BundleIdListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
            ),
          ),
        ]),
      ),
      Owner: v.optional(
        v.intersect([
          BundleOwnerSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeWorkspaceBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
