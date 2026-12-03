import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.string(),
      egressAccessLogs: v.optional(
        v.pipe(
          v.partial(
            v.object({
              LogGroupName: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('Customize the log group name.')),
              ]),
            }),
          ),
          v.description('Configure egress access logging.'),
        ),
      ),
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
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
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
    v.object({
      authorization: v.optional(
        v.pipe(
          v.partial(
            v.object({
              CdnIdentifierSecret: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
                  ),
                ),
              ]),
              SecretsRoleArn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('CDN Authorization credentials'),
        ),
      ),
      egressAccessLogs: v.optional(
        v.pipe(
          v.partial(
            v.object({
              LogGroupName: v.intersect([
                StringSchema,
                v.pipe(v.any(), v.description('Customize the log group name.')),
              ]),
            }),
          ),
          v.description('Configure egress access logging.'),
        ),
      ),
      id: v.pipe(v.string(), v.description('The ID of the PackagingGroup.')),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), StringSchema),
          v.description('A collection of tags associated with a resource'),
        ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      authorization: v.optional(
        v.pipe(
          v.partial(
            v.object({
              CdnIdentifierSecret: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
                  ),
                ),
              ]),
              SecretsRoleArn: v.intersect([
                StringSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('CDN Authorization credentials'),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
  .output(DeletePackagingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
