import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BucketSchema,
  BucketsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  PatchRetentionRulesSchema,
  PostBucketRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
} from '../components'

const t = initTRPC.create()

export const bucketsRouter = t.router({
  getBuckets: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
        after: z.string().exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
      }),
    )
    .output(BucketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckets: t.procedure
    .input(PostBucketRequestSchema)
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketID: t.procedure
    .input(z.object({ bucketID: z.string() }))
    .output(BucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketID: t.procedure.input(z.object({ bucketID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBucketsBucketID: t.procedure
    .input(
      z.object({
        bucketID: z.string(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        retentionRules: PatchRetentionRulesSchema.exactOptional(),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDLabels: t.procedure
    .input(z.object({ bucketID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDLabels: t.procedure
    .input(z.object({ bucketID: z.string(), labelID: z.string().exactOptional() }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDLabelsLabelID: t.procedure
    .input(z.object({ bucketID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDMembers: t.procedure
    .input(z.object({ bucketID: z.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDMembers: t.procedure
    .input(z.object({ bucketID: z.string(), id: z.string(), name: z.string().exactOptional() }))
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDMembersUserID: t.procedure
    .input(z.object({ userID: z.string(), bucketID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDOwners: t.procedure
    .input(z.object({ bucketID: z.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDOwners: t.procedure
    .input(z.object({ bucketID: z.string(), id: z.string(), name: z.string().exactOptional() }))
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDOwnersUserID: t.procedure
    .input(z.object({ userID: z.string(), bucketID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
