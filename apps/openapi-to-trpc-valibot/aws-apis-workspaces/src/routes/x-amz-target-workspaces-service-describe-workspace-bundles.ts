import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BundleIdListSchema,
  BundleOwnerSchema,
  DescribeWorkspaceBundlesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDescribeWorkspaceBundlesRouter = t.router({
  postXAmzTargetWorkspacesServiceDescribeWorkspaceBundles: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.string(),
          BundleIds: v.intersect([
            BundleIdListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The identifiers of the bundles. You cannot combine this parameter with any other filter.',
              ),
            ),
          ]),
          Owner: v.intersect([
            BundleOwnerSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>The owner of the bundles. You cannot combine this parameter with any other filter.</p> <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>. To describe the bundles that belong to your account, don't specify a value.</p>",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeWorkspaceBundlesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
