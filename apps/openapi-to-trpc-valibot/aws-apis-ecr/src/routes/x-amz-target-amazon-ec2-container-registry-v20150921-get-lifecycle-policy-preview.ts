import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetLifecyclePolicyPreviewResponseSchema,
  ImageIdentifierListSchema,
  LifecyclePolicyPreviewFilterSchema,
  RegistryIdSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreviewRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicyPreview: t.procedure
      .input(
        v.object({
          maxResults: v.optional(v.string()),
          nextToken: v.optional(v.string()),
          registryId: v.optional(
            v.intersect([
              RegistryIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Web Services account ID associated with the registry that contains the repository. If you do not specify a registry, the default registry is assumed.',
                ),
              ),
            ]),
          ),
          repositoryName: v.intersect([
            RepositoryNameSchema,
            v.pipe(v.any(), v.description('The name of the repository.')),
          ]),
          imageIds: v.optional(
            v.intersect([
              ImageIdentifierListSchema,
              v.pipe(v.any(), v.description('The list of imageIDs to be included.')),
            ]),
          ),
          filter: v.optional(
            v.intersect([
              LifecyclePolicyPreviewFilterSchema,
              v.pipe(
                v.any(),
                v.description(
                  'An optional parameter that filters results based on image tag status and all tags, if tagged.',
                ),
              ),
            ]),
          ),
        }),
      )
      .output(GetLifecyclePolicyPreviewResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
