import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArnListSchema,
  DescribeImagesResultSchema,
  StringListSchema,
  VisibilityTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetPhotonAdminProxyServiceDescribeImagesRouter = t.router({
  postXAmzTargetPhotonAdminProxyServiceDescribeImages: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Names: v.intersect([
            StringListSchema,
            v.pipe(
              v.any(),
              v.description('The names of the public or private images to describe.'),
            ),
          ]),
          Arns: v.intersect([
            ArnListSchema,
            v.pipe(
              v.any(),
              v.description('The ARNs of the public, private, and shared images to describe.'),
            ),
          ]),
          Type: v.intersect([
            VisibilityTypeSchema,
            v.pipe(
              v.any(),
              v.description('The type of image (public, private, or shared) to describe. '),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeImagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
