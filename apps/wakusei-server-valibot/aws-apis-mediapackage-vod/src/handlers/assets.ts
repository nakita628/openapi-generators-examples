import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateAssetResponseSchema,
  DeleteAssetResponseSchema,
  DescribeAssetResponseSchema,
  ListAssetsResponseSchema,
  StringSchema,
} from '../components'

export const getAssets = os
  .route({
    method: 'GET',
    path: '/assets',
    description: 'Returns a collection of MediaPackage VOD Asset resources.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      nextToken: v.optional(v.string()),
      packagingGroupId: v.optional(v.string()),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssets = os
  .route({
    method: 'POST',
    path: '/assets',
    description: 'Creates a new MediaPackage VOD Asset resource.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier for the Asset.')),
      packagingGroupId: v.pipe(
        v.string(),
        v.description('The ID of the PackagingGroup for the Asset.'),
      ),
      resourceId: v.optional(
        v.pipe(v.string(), v.description('The resource ID to include in SPEKE key requests.')),
      ),
      sourceArn: v.pipe(v.string(), v.description('ARN of the source object in S3.')),
      sourceRoleArn: v.pipe(
        v.string(),
        v.description('The IAM role ARN used to access the source S3 bucket.'),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description('A collection of tags associated with a resource'),
        ),
      ),
    }),
  )
  .output(CreateAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetsId = os
  .route({
    method: 'GET',
    path: '/assets/{id}',
    description: 'Returns a description of a MediaPackage VOD Asset resource.',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(DescribeAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetsId = os
  .route({
    method: 'DELETE',
    path: '/assets/{id}',
    description: 'Deletes an existing MediaPackage VOD Asset resource.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(DeleteAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
