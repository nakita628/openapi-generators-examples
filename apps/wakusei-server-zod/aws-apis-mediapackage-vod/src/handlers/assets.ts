import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      packagingGroupId: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      id: z.string().meta({ description: 'The unique identifier for the Asset.' }),
      packagingGroupId: z
        .string()
        .meta({ description: 'The ID of the PackagingGroup for the Asset.' }),
      resourceId: z
        .string()
        .meta({ description: 'The resource ID to include in SPEKE key requests.' })
        .exactOptional(),
      sourceArn: z.string().meta({ description: 'ARN of the source object in S3.' }),
      sourceRoleArn: z
        .string()
        .meta({ description: 'The IAM role ARN used to access the source S3 bucket.' }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({ description: 'A collection of tags associated with a resource' })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(DeleteAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
