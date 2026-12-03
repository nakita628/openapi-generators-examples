import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeImageScanFindingsResponseSchema,
  ImageIdentifierSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindingsRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921DescribeImageScanFindings: t.procedure
      .input(
        z.object({
          maxResults: z.string().exactOptional(),
          nextToken: z.string().exactOptional(),
          registryId: z
            .intersection(
              RegistryIdSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Web Services account ID associated with the registry that contains the repository in which to describe the image scan findings for. If you do not specify a registry, the default registry is assumed.',
                }),
            )
            .exactOptional(),
          repositoryName: z.intersection(
            RepositoryNameSchema,
            z
              .any()
              .meta({
                description:
                  'The repository for the image for which to describe the scan findings.',
              }),
          ),
          imageId: ImageIdentifierSchema,
        }),
      )
      .output(DescribeImageScanFindingsResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
