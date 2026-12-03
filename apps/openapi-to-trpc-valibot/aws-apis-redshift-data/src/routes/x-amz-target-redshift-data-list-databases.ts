import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
        Database: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the database. This parameter is required when authenticating using either Secrets Manager or temporary credentials. ',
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
    .output(ListDatabasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
