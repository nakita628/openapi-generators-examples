import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListTablesResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from '../components'

export const postXAmzTargetRedshiftDataListTables = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RedshiftData.ListTables',
    description:
      '<p>List the tables in a database. If neither <code>SchemaPattern</code> nor <code>TablePattern</code> are specified, then all tables in the database are returned. A token is returned to page through the table list. Depending on the authorization method, use one of the following combinations of request parameters: </p> <ul> <li> <p>Secrets Manager - when connecting to a cluster, provide the <code>secret-arn</code> of a secret stored in Secrets Manager which has <code>username</code> and <code>password</code>. The specified secret contains credentials to connect to the <code>database</code> you specify. When you are connecting to a cluster, you also supply the database name, If you provide a cluster identifier (<code>dbClusterIdentifier</code>), it must match the cluster identifier stored in the secret. When you are connecting to a serverless workgroup, you also supply the database name.</p> </li> <li> <p>Temporary credentials - when connecting to your data warehouse, choose one of the following options:</p> <ul> <li> <p>When connecting to a serverless workgroup, specify the workgroup name and database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift-serverless:GetCredentials</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as an IAM identity, specify the cluster identifier and the database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift:GetClusterCredentialsWithIAM</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as a database user, specify the cluster identifier, the database name, and the database user name. Also, permission to call the <code>redshift:GetClusterCredentials</code> operation is required.</p> </li> </ul> </li> </ul> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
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
              'The name of the database that contains the tables to list. If <code>ConnectedDatabase</code> is not specified, this is also the database to connect to with your authentication credentials.',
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
                'A pattern to filter results by schema name. Within a schema pattern, "%" means match any substring of 0 or more characters and "_" means match any one character. Only schema name entries matching the search pattern are returned. If <code>SchemaPattern</code> is not specified, then all tables that match <code>TablePattern</code> are returned. If neither <code>SchemaPattern</code> or <code>TablePattern</code> are specified, then all tables are returned. ',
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
      TablePattern: z
        .intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'A pattern to filter results by table name. Within a table pattern, "%" means match any substring of 0 or more characters and "_" means match any one character. Only table name entries matching the search pattern are returned. If <code>TablePattern</code> is not specified, then all tables that match <code>SchemaPattern</code>are returned. If neither <code>SchemaPattern</code> or <code>TablePattern</code> are specified, then all tables are returned. ',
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
  .output(ListTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
