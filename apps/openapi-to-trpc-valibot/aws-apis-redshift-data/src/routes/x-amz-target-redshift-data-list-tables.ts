import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListTablesResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRedshiftDataListTablesRouter = t.router({
  postXAmzTargetRedshiftDataListTables: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ClusterIdentifier: v.optional(
          v.intersect([
            LocationSchema,
            v.pipe(
              v.any(),
              v.description(
                'The cluster identifier. This parameter is required when connecting to a cluster and authenticating using either Secrets Manager or temporary credentials. ',
              ),
            ),
          ]),
        ),
        ConnectedDatabase: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A database name. The connected database is specified when you connect with your authentication credentials. ',
              ),
            ),
          ]),
        ),
        Database: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the database that contains the tables to list. If <code>ConnectedDatabase</code> is not specified, this is also the database to connect to with your authentication credentials.',
            ),
          ),
        ]),
        DbUser: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The database user name. This parameter is required when connecting to a cluster as a database user and authenticating using temporary credentials. ',
              ),
            ),
          ]),
        ),
        SchemaPattern: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A pattern to filter results by schema name. Within a schema pattern, "%" means match any substring of 0 or more characters and "_" means match any one character. Only schema name entries matching the search pattern are returned. If <code>SchemaPattern</code> is not specified, then all tables that match <code>TablePattern</code> are returned. If neither <code>SchemaPattern</code> or <code>TablePattern</code> are specified, then all tables are returned. ',
              ),
            ),
          ]),
        ),
        SecretArn: v.optional(
          v.intersect([
            SecretArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name or ARN of the secret that enables access to the database. This parameter is required when authenticating using Secrets Manager. ',
              ),
            ),
          ]),
        ),
        TablePattern: v.optional(
          v.intersect([
            StringSchema,
            v.pipe(
              v.any(),
              v.description(
                'A pattern to filter results by table name. Within a table pattern, "%" means match any substring of 0 or more characters and "_" means match any one character. Only table name entries matching the search pattern are returned. If <code>TablePattern</code> is not specified, then all tables that match <code>SchemaPattern</code>are returned. If neither <code>SchemaPattern</code> or <code>TablePattern</code> are specified, then all tables are returned. ',
              ),
            ),
          ]),
        ),
        WorkgroupName: v.optional(
          v.intersect([
            WorkgroupNameStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The serverless workgroup name or Amazon Resource Name (ARN). This parameter is required when connecting to a serverless workgroup and authenticating using either Secrets Manager or temporary credentials.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListTablesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
