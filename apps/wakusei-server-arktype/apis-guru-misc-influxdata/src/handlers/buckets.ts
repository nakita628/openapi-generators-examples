import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'org?': type('string'),
      'orgID?': type('string'),
      'name?': type('string'),
      'id?': type('string'),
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
  .input(type({ bucketID: type('string') }))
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
  .input(type({ bucketID: type('string') }))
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
    type({
      bucketID: type('string'),
      'description?': type('string'),
      'name?': type('string'),
      'retentionRules?': PatchRetentionRulesSchema,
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
  .input(type({ bucketID: type('string') }))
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
  .input(type({ bucketID: type('string'), 'labelID?': type('string') }))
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
  .input(type({ bucketID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIDMembers = os
  .route({
    method: 'GET',
    path: '/buckets/{bucketID}/members',
    tags: ['Buckets'],
    summary: 'List all users with member privileges for a bucket',
    successDescription: 'A list of bucket members',
  })
  .input(type({ bucketID: type('string') }))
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
  .input(type({ bucketID: type('string'), id: type('string'), 'name?': type('string') }))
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
  .input(type({ userID: type('string'), bucketID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBucketsBucketIDOwners = os
  .route({
    method: 'GET',
    path: '/buckets/{bucketID}/owners',
    tags: ['Buckets'],
    summary: 'List all owners of a bucket',
    successDescription: 'A list of bucket owners',
  })
  .input(type({ bucketID: type('string') }))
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
  .input(type({ bucketID: type('string'), id: type('string'), 'name?': type('string') }))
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
  .input(type({ userID: type('string'), bucketID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
