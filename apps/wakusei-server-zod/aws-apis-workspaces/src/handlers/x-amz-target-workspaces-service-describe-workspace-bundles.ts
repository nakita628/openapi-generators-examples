import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      NextToken: z.string().exactOptional(),
      BundleIds: z
        .intersection(
          BundleIdListSchema,
          z
            .any()
            .meta({
              description:
                'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
            }),
        )
        .exactOptional(),
      Owner: z
        .intersection(
          BundleOwnerSchema,
          z
            .any()
            .meta({
              description:
                "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeWorkspaceBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
