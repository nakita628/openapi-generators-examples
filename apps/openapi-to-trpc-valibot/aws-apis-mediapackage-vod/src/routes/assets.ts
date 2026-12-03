import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          nextToken: v.string(),
          packagingGroupId: v.string(),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DescribeAssetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssetsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DeleteAssetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
