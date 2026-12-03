import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateAssetResponseSchema,
  DeleteAssetResponseSchema,
  DescribeAssetResponseSchema,
  ListAssetsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const assetsRouter = t.router({
  getAssets: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z.string().exactOptional(),
        packagingGroupId: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DescribeAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssetsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeleteAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
