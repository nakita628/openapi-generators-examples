import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Names: z
          .intersection(
            StringListSchema,
            z.any().meta({ description: 'The names of the public or private images to describe.' }),
          )
          .exactOptional(),
        Arns: z
          .intersection(
            ArnListSchema,
            z
              .any()
              .meta({
                description: 'The ARNs of the public, private, and shared images to describe.',
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            VisibilityTypeSchema,
            z
              .any()
              .meta({
                description: 'The type of image (public, private, or shared) to describe. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeImagesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
