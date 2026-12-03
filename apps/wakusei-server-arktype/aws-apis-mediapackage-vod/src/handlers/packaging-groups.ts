import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ConfigureLogsResponseSchema,
  CreatePackagingGroupResponseSchema,
  DeletePackagingGroupResponseSchema,
  DescribePackagingGroupResponseSchema,
  ListPackagingGroupsResponseSchema,
  StringSchema,
  UpdatePackagingGroupResponseSchema,
} from '../components'

export const putPackagingGroupsIdConfigureLogs = os
  .route({
    method: 'PUT',
    path: '/packaging_groups/{id}/configure_logs',
    description: "Changes the packaging group's properities to configure log subscription",
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string'),
      'egressAccessLogs?': type({
        'LogGroupName?': type(StringSchema).and(
          type('unknown').describe('Customize the log group name.'),
        ),
      }).describe('Configure egress access logging.'),
    }),
  )
  .output(ConfigureLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagingGroups = os
  .route({
    method: 'GET',
    path: '/packaging_groups',
    description: 'Returns a collection of MediaPackage VOD PackagingGroup resources.',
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
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListPackagingGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPackagingGroups = os
  .route({
    method: 'POST',
    path: '/packaging_groups',
    description: 'Creates a new MediaPackage VOD PackagingGroup resource.',
    successDescription: 'Success',
  })
  .input(
    type({
      'authorization?': type({
        'CdnIdentifierSecret?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
          ),
        ),
        'SecretsRoleArn?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
          ),
        ),
      }).describe('CDN Authorization credentials'),
      'egressAccessLogs?': type({
        'LogGroupName?': type(StringSchema).and(
          type('unknown').describe('Customize the log group name.'),
        ),
      }).describe('Configure egress access logging.'),
      id: type('string').describe('The ID of the PackagingGroup.'),
      'tags?': type({ '[string]': StringSchema }).describe(
        'A collection of tags associated with a resource',
      ),
    }),
  )
  .output(CreatePackagingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPackagingGroupsId = os
  .route({
    method: 'GET',
    path: '/packaging_groups/{id}',
    description: 'Returns a description of a MediaPackage VOD PackagingGroup resource.',
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(DescribePackagingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPackagingGroupsId = os
  .route({
    method: 'PUT',
    path: '/packaging_groups/{id}',
    description:
      "Updates a specific packaging group. You can't change the id attribute or any other system-generated attributes.",
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string'),
      'authorization?': type({
        'CdnIdentifierSecret?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
          ),
        ),
        'SecretsRoleArn?': type(StringSchema).and(
          type('unknown').describe(
            'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
          ),
        ),
      }).describe('CDN Authorization credentials'),
    }),
  )
  .output(UpdatePackagingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePackagingGroupsId = os
  .route({
    method: 'DELETE',
    path: '/packaging_groups/{id}',
    description: 'Deletes a MediaPackage VOD PackagingGroup resource.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(type({ id: type('string') }))
  .output(DeletePackagingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
