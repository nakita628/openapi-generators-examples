import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      after: v.optional(v.string()),
      org: v.optional(v.string()),
      orgID: v.optional(v.string()),
      name: v.optional(v.string()),
      id: v.optional(v.string()),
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
  .input(v.object({ bucketID: v.string() }))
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
  .input(v.object({ bucketID: v.string() }))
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
    v.object({
      bucketID: v.string(),
      description: v.optional(v.string()),
      name: v.optional(v.string()),
      retentionRules: v.optional(PatchRetentionRulesSchema),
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
  .input(v.object({ bucketID: v.string() }))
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
  .input(v.object({ bucketID: v.string(), labelID: v.optional(v.string()) }))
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
  .input(v.object({ bucketID: v.string(), labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIDMembers = os
  .route({
    method: 'GET',
    path: '/buckets/{bucketID}/members',
    tags: ['Buckets'],
    summary: 'List all users with member privileges for a bucket',
    successDescription: 'A list of bucket members',
  })
  .input(v.object({ bucketID: v.string() }))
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
  .input(v.object({ bucketID: v.string(), id: v.string(), name: v.optional(v.string()) }))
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
  .input(v.object({ userID: v.string(), bucketID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIDOwners = os
  .route({
    method: 'GET',
    path: '/buckets/{bucketID}/owners',
    tags: ['Buckets'],
    summary: 'List all owners of a bucket',
    successDescription: 'A list of bucket owners',
  })
  .input(v.object({ bucketID: v.string() }))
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
  .input(v.object({ bucketID: v.string(), id: v.string(), name: v.optional(v.string()) }))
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
  .input(v.object({ userID: v.string(), bucketID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
