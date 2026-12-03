import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListDatabasesResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataListDatabasesRouter = t.router({
  postXAmzTargetRedshiftDataListDatabases: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ClusterIdentifier: z
          .intersection(
            LocationSchema,
            z
              .any()
              .meta({
                description:
                  'The cluster identifier. This parameter is required when connecting to a cluster and authenticating using either Secrets Manager or temporary credentials. ',
              }),
          )
          .exactOptional(),
        Database: z.intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the database. This parameter is required when authenticating using either Secrets Manager or temporary credentials. ',
            }),
        ),
        DbUser: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The database user name. This parameter is required when connecting to a cluster as a database user and authenticating using temporary credentials. ',
              }),
          )
          .exactOptional(),
        SecretArn: z
          .intersection(
            SecretArnSchema,
            z
              .any()
              .meta({
                description:
                  'The name or ARN of the secret that enables access to the database. This parameter is required when authenticating using Secrets Manager. ',
              }),
          )
          .exactOptional(),
        WorkgroupName: z
          .intersection(
            WorkgroupNameStringSchema,
            z
              .any()
              .meta({
                description:
                  'The serverless workgroup name or Amazon Resource Name (ARN). This parameter is required when connecting to a serverless workgroup and authenticating using either Secrets Manager or temporary credentials.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDatabasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
