import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const packagingGroupsRouter = t.router({
  putPackagingGroupsIdConfigureLogs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagingGroups: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPackagingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPackagingGroups: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPackagingGroupsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DescribePackagingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPackagingGroupsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePackagingGroupsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeletePackagingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
