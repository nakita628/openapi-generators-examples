import { os } from '@orpc/server'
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

export const getBuckets = os
  .route({
    method: 'GET',
    path: '/buckets',
    tags: ['Buckets'],
    summary: 'List all buckets',
    successDescription: 'A list of buckets',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(20)
        .exactOptional(),
      after: z.string().exactOptional(),
      org: z.string().exactOptional(),
      orgID: z.string().exactOptional(),
      name: z.string().exactOptional(),
      id: z.string().exactOptional(),
    }),
  )
  .output(BucketsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBuckets = os
  .route({
    method: 'POST',
    path: '/buckets',
    tags: ['Buckets'],
    summary: 'Create a bucket',
    successStatus: 201,
    successDescription: 'Bucket created',
  })
  .input(PostBucketRequestSchema)
  .output(BucketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketID = os
  .route({
    method: 'GET',
    path: '/buckets/{bucketID}',
    tags: ['Buckets'],
    summary: 'Retrieve a bucket',
    successDescription: 'Bucket details',
  })
  .input(z.object({ bucketID: z.string() }))
  .output(BucketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBucketsBucketID = os
  .route({
    method: 'DELETE',
    path: '/buckets/{bucketID}',
    tags: ['Buckets'],
    summary: 'Delete a bucket',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(z.object({ bucketID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBucketsBucketID = os
  .route({
    method: 'PATCH',
    path: '/buckets/{bucketID}',
    tags: ['Buckets'],
    summary: 'Update a bucket',
    successDescription: 'An updated bucket',
  })
  .input(
    z.object({
      bucketID: z.string(),
      description: z.string().exactOptional(),
      name: z.string().exactOptional(),
      retentionRules: PatchRetentionRulesSchema.exactOptional(),
    }),
  )
  .output(BucketSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIDLabels = os
  .route({
    method: 'GET',
    path: '/buckets/{bucketID}/labels',
    tags: ['Buckets'],
    summary: 'List all labels for a bucket',
    successDescription: 'A list of all labels for a bucket',
  })
  .input(z.object({ bucketID: z.string() }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBucketsBucketIDLabels = os
  .route({
    method: 'POST',
    path: '/buckets/{bucketID}/labels',
    tags: ['Buckets'],
    summary: 'Add a label to a bucket',
    successStatus: 201,
    successDescription: 'The newly added label',
  })
  .input(z.object({ bucketID: z.string(), labelID: z.string().exactOptional() }))
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBucketsBucketIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/buckets/{bucketID}/labels/{labelID}',
    tags: ['Buckets'],
    summary: 'Delete a label from a bucket',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(z.object({ bucketID: z.string(), labelID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIDMembers = os
  .route({
    method: 'GET',
    path: '/buckets/{bucketID}/members',
    tags: ['Buckets'],
    summary: 'List all users with member privileges for a bucket',
    successDescription: 'A list of bucket members',
  })
  .input(z.object({ bucketID: z.string() }))
  .output(ResourceMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBucketsBucketIDMembers = os
  .route({
    method: 'POST',
    path: '/buckets/{bucketID}/members',
    tags: ['Buckets'],
    summary: 'Add a member to a bucket',
    successStatus: 201,
    successDescription: 'Member added to bucket',
  })
  .input(z.object({ bucketID: z.string(), id: z.string(), name: z.string().exactOptional() }))
  .output(ResourceMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBucketsBucketIDMembersUserID = os
  .route({
    method: 'DELETE',
    path: '/buckets/{bucketID}/members/{userID}',
    tags: ['Buckets'],
    summary: 'Remove a member from a bucket',
    successStatus: 204,
    successDescription: 'Member removed',
  })
  .input(z.object({ userID: z.string(), bucketID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIDOwners = os
  .route({
    method: 'GET',
    path: '/buckets/{bucketID}/owners',
    tags: ['Buckets'],
    summary: 'List all owners of a bucket',
    successDescription: 'A list of bucket owners',
  })
  .input(z.object({ bucketID: z.string() }))
  .output(ResourceOwnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBucketsBucketIDOwners = os
  .route({
    method: 'POST',
    path: '/buckets/{bucketID}/owners',
    tags: ['Buckets'],
    summary: 'Add an owner to a bucket',
    successStatus: 201,
    successDescription: 'Bucket owner added',
  })
  .input(z.object({ bucketID: z.string(), id: z.string(), name: z.string().exactOptional() }))
  .output(ResourceOwnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBucketsBucketIDOwnersUserID = os
  .route({
    method: 'DELETE',
    path: '/buckets/{bucketID}/owners/{userID}',
    tags: ['Buckets'],
    summary: 'Remove an owner from a bucket',
    successStatus: 204,
    successDescription: 'Owner removed',
  })
  .input(z.object({ userID: z.string(), bucketID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
