import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'nextToken?': type('string'),
      'packagingGroupId?': type('string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      id: type('string').describe('The unique identifier for the Asset.'),
      packagingGroupId: type('string').describe('The ID of the PackagingGroup for the Asset.'),
      'resourceId?': type('string').describe('The resource ID to include in SPEKE key requests.'),
      sourceArn: type('string').describe('ARN of the source object in S3.'),
      sourceRoleArn: type('string').describe(
        'The IAM role ARN used to access the source S3 bucket.',
      ),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A collection of tags associated with a resource',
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .output(DeleteAssetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
