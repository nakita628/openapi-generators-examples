import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BundleIdListSchema,
  BundleOwnerSchema,
  DescribeWorkspaceBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceBundlesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceBundles: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
