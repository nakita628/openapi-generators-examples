import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeTableResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from '../components'

export const postXAmzTargetRedshiftDataDescribeTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RedshiftData.DescribeTable',
    description:
      '<p>Describes the detailed information about a table from metadata in the cluster. The information includes its columns. A token is returned to page through the column list. Depending on the authorization method, use one of the following combinations of request parameters: </p> <ul> <li> <p>Secrets Manager - when connecting to a cluster, provide the <code>secret-arn</code> of a secret stored in Secrets Manager which has <code>username</code> and <code>password</code>. The specified secret contains credentials to connect to the <code>database</code> you specify. When you are connecting to a cluster, you also supply the database name, If you provide a cluster identifier (<code>dbClusterIdentifier</code>), it must match the cluster identifier stored in the secret. When you are connecting to a serverless workgroup, you also supply the database name.</p> </li> <li> <p>Temporary credentials - when connecting to your data warehouse, choose one of the following options:</p> <ul> <li> <p>When connecting to a serverless workgroup, specify the workgroup name and database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift-serverless:GetCredentials</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as an IAM identity, specify the cluster identifier and the database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift:GetClusterCredentialsWithIAM</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as a database user, specify the cluster identifier, the database name, and the database user name. Also, permission to call the <code>redshift:GetClusterCredentials</code> operation is required.</p> </li> </ul> </li> </ul> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
