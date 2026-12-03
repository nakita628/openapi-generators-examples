import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string(),
      egressAccessLogs: z
        .object({
          LogGroupName: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'Customize the log group name.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Configure egress access logging.' })
        .exactOptional(),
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
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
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
    z.object({
      authorization: z
        .object({
          CdnIdentifierSecret: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
                }),
            )
            .exactOptional(),
          SecretsRoleArn: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'CDN Authorization credentials' })
        .exactOptional(),
      egressAccessLogs: z
        .object({
          LogGroupName: z
            .intersection(
              StringSchema,
              z.any().meta({ description: 'Customize the log group name.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Configure egress access logging.' })
        .exactOptional(),
      id: z.string().meta({ description: 'The ID of the PackagingGroup.' }),
      tags: z
        .record(z.string(), StringSchema)
        .meta({ description: 'A collection of tags associated with a resource' })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.string(),
      authorization: z
        .object({
          CdnIdentifierSecret: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) for the secret in AWS Secrets Manager that is used for CDN authorization.',
                }),
            )
            .exactOptional(),
          SecretsRoleArn: z
            .intersection(
              StringSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name (ARN) for the IAM role that allows MediaPackage to communicate with AWS Secrets Manager.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'CDN Authorization credentials' })
        .exactOptional(),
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
  .input(z.object({ id: z.string() }))
  .output(DeletePackagingGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
