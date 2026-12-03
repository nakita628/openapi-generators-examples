import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeTableResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataDescribeTableRouter = t.router({
  postXAmzTargetRedshiftDataDescribeTable: t.procedure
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
                'The name of the database that contains the tables to be described. If <code>ConnectedDatabase</code> is not specified, this is also the database to connect to with your authentication credentials.',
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
        Schema: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The schema that contains the table. If no schema is specified, then matching tables for all schemas are returned. ',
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
        Table: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The table name. If no table is specified, then all tables for all matching schemas are returned. If no table and no schema is specified, then all tables for all schemas in the database are returned',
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
    .output(DescribeTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
