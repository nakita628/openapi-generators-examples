import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListSchemasResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataListSchemasRouter = t.router({
  postXAmzTargetRedshiftDataListSchemas: t.procedure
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
        ConnectedDatabase: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A database name. The connected database is specified when you connect with your authentication credentials. ',
              }),
          )
          .exactOptional(),
        Database: z.intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The name of the database that contains the schemas to list. If <code>ConnectedDatabase</code> is not specified, this is also the database to connect to with your authentication credentials.',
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
        SchemaPattern: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'A pattern to filter results by schema name. Within a schema pattern, "%" means match any substring of 0 or more characters and "_" means match any one character. Only schema name entries matching the search pattern are returned. ',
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
    .output(ListSchemasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
