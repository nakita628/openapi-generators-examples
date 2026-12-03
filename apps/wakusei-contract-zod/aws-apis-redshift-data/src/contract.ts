import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BatchExecuteStatementInputSchema,
  BatchExecuteStatementOutputSchema,
  BooleanSchema,
  CancelStatementRequestSchema,
  CancelStatementResponseSchema,
  DescribeStatementRequestSchema,
  DescribeStatementResponseSchema,
  DescribeTableResponseSchema,
  ExecuteStatementInputSchema,
  ExecuteStatementOutputSchema,
  GetStatementResultResponseSchema,
  ListDatabasesResponseSchema,
  ListSchemasResponseSchema,
  ListStatementsResponseSchema,
  ListTablesResponseSchema,
  LocationSchema,
  SecretArnSchema,
  StatementIdSchema,
  StatementNameStringSchema,
  StatusStringSchema,
  StringSchema,
  WorkgroupNameStringSchema,
} from './components'

export const contract = {
  postXAmzTargetRedshiftDataBatchExecuteStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=RedshiftData.BatchExecuteStatement',
      description:
        '<p>Runs one or more SQL statements, which can be data manipulation language (DML) or data definition language (DDL). Depending on the authorization method, use one of the following combinations of request parameters: </p> <ul> <li> <p>Secrets Manager - when connecting to a cluster, provide the <code>secret-arn</code> of a secret stored in Secrets Manager which has <code>username</code> and <code>password</code>. The specified secret contains credentials to connect to the <code>database</code> you specify. When you are connecting to a cluster, you also supply the database name, If you provide a cluster identifier (<code>dbClusterIdentifier</code>), it must match the cluster identifier stored in the secret. When you are connecting to a serverless workgroup, you also supply the database name.</p> </li> <li> <p>Temporary credentials - when connecting to your data warehouse, choose one of the following options:</p> <ul> <li> <p>When connecting to a serverless workgroup, specify the workgroup name and database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift-serverless:GetCredentials</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as an IAM identity, specify the cluster identifier and the database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift:GetClusterCredentialsWithIAM</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as a database user, specify the cluster identifier, the database name, and the database user name. Also, permission to call the <code>redshift:GetClusterCredentials</code> operation is required.</p> </li> </ul> </li> </ul> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(BatchExecuteStatementInputSchema)
    .output(BatchExecuteStatementOutputSchema),
  postXAmzTargetRedshiftDataCancelStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=RedshiftData.CancelStatement',
      description:
        '<p>Cancels a running query. To be canceled, a query must be running. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(CancelStatementRequestSchema)
    .output(CancelStatementResponseSchema),
  postXAmzTargetRedshiftDataDescribeStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=RedshiftData.DescribeStatement',
      description:
        '<p>Describes the details about a specific instance when a query was run by the Amazon Redshift Data API. The information includes when the query started, when it finished, the query status, the number of rows returned, and the SQL statement. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(DescribeStatementRequestSchema)
    .output(DescribeStatementResponseSchema),
  postXAmzTargetRedshiftDataDescribeTable: oc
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
    .output(DescribeTableResponseSchema),
  postXAmzTargetRedshiftDataExecuteStatement: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=RedshiftData.ExecuteStatement',
      description:
        '<p>Runs an SQL statement, which can be data manipulation language (DML) or data definition language (DDL). This statement must be a single SQL statement. Depending on the authorization method, use one of the following combinations of request parameters: </p> <ul> <li> <p>Secrets Manager - when connecting to a cluster, provide the <code>secret-arn</code> of a secret stored in Secrets Manager which has <code>username</code> and <code>password</code>. The specified secret contains credentials to connect to the <code>database</code> you specify. When you are connecting to a cluster, you also supply the database name, If you provide a cluster identifier (<code>dbClusterIdentifier</code>), it must match the cluster identifier stored in the secret. When you are connecting to a serverless workgroup, you also supply the database name.</p> </li> <li> <p>Temporary credentials - when connecting to your data warehouse, choose one of the following options:</p> <ul> <li> <p>When connecting to a serverless workgroup, specify the workgroup name and database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift-serverless:GetCredentials</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as an IAM identity, specify the cluster identifier and the database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift:GetClusterCredentialsWithIAM</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as a database user, specify the cluster identifier, the database name, and the database user name. Also, permission to call the <code>redshift:GetClusterCredentials</code> operation is required.</p> </li> </ul> </li> </ul> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(ExecuteStatementInputSchema)
    .output(ExecuteStatementOutputSchema),
  postXAmzTargetRedshiftDataGetStatementResult: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=RedshiftData.GetStatementResult',
      description:
        '<p>Fetches the temporarily cached result of an SQL statement. A token is returned to page through the statement results. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        Id: z.intersection(
          StatementIdSchema,
          z
            .any()
            .meta({
              description:
                'The identifier of the SQL statement whose results are to be fetched. This value is a universally unique identifier (UUID) generated by Amazon Redshift Data API. A suffix indicates then number of the SQL statement. For example, <code>d9b6c0c9-0747-4bf4-b142-e8883122f766:2</code> has a suffix of <code>:2</code> that indicates the second SQL statement of a batch query. This identifier is returned by <code>BatchExecuteStatment</code>, <code>ExecuteStatment</code>, and <code>ListStatements</code>. ',
            }),
        ),
      }),
    )
    .output(GetStatementResultResponseSchema),
  postXAmzTargetRedshiftDataListDatabases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=RedshiftData.ListDatabases',
      description:
        '<p>List the databases in a cluster. A token is returned to page through the database list. Depending on the authorization method, use one of the following combinations of request parameters: </p> <ul> <li> <p>Secrets Manager - when connecting to a cluster, provide the <code>secret-arn</code> of a secret stored in Secrets Manager which has <code>username</code> and <code>password</code>. The specified secret contains credentials to connect to the <code>database</code> you specify. When you are connecting to a cluster, you also supply the database name, If you provide a cluster identifier (<code>dbClusterIdentifier</code>), it must match the cluster identifier stored in the secret. When you are connecting to a serverless workgroup, you also supply the database name.</p> </li> <li> <p>Temporary credentials - when connecting to your data warehouse, choose one of the following options:</p> <ul> <li> <p>When connecting to a serverless workgroup, specify the workgroup name and database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift-serverless:GetCredentials</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as an IAM identity, specify the cluster identifier and the database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift:GetClusterCredentialsWithIAM</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as a database user, specify the cluster identifier, the database name, and the database user name. Also, permission to call the <code>redshift:GetClusterCredentials</code> operation is required.</p> </li> </ul> </li> </ul> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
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
    .output(ListDatabasesResponseSchema),
  postXAmzTargetRedshiftDataListSchemas: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=RedshiftData.ListSchemas',
      description:
        '<p>Lists the schemas in a database. A token is returned to page through the schema list. Depending on the authorization method, use one of the following combinations of request parameters: </p> <ul> <li> <p>Secrets Manager - when connecting to a cluster, provide the <code>secret-arn</code> of a secret stored in Secrets Manager which has <code>username</code> and <code>password</code>. The specified secret contains credentials to connect to the <code>database</code> you specify. When you are connecting to a cluster, you also supply the database name, If you provide a cluster identifier (<code>dbClusterIdentifier</code>), it must match the cluster identifier stored in the secret. When you are connecting to a serverless workgroup, you also supply the database name.</p> </li> <li> <p>Temporary credentials - when connecting to your data warehouse, choose one of the following options:</p> <ul> <li> <p>When connecting to a serverless workgroup, specify the workgroup name and database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift-serverless:GetCredentials</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as an IAM identity, specify the cluster identifier and the database name. The database user name is derived from the IAM identity. For example, <code>arn:iam::123456789012:user:foo</code> has the database user name <code>IAM:foo</code>. Also, permission to call the <code>redshift:GetClusterCredentialsWithIAM</code> operation is required.</p> </li> <li> <p>When connecting to a cluster as a database user, specify the cluster identifier, the database name, and the database user name. Also, permission to call the <code>redshift:GetClusterCredentials</code> operation is required.</p> </li> </ul> </li> </ul> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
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
    .output(ListSchemasResponseSchema),
  postXAmzTargetRedshiftDataListStatements: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=RedshiftData.ListStatements',
      description:
        '<p>List of SQL statements. By default, only finished statements are shown. A token is returned to page through the statement list. </p> <p>For more information about the Amazon Redshift Data API and CLI usage examples, see <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html">Using the Amazon Redshift Data API</a> in the <i>Amazon Redshift Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RoleLevel: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  "A value that filters which statements to return in the response. If true, all statements run by the caller's IAM role are returned. If false, only statements run by the caller's IAM role in the current IAM session are returned. The default is true. ",
              }),
          )
          .exactOptional(),
        StatementName: z
          .intersection(
            StatementNameStringSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the SQL statement specified as input to <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> to identify the query. You can list multiple statements by providing a prefix that matches the beginning of the statement name. For example, to list myStatement1, myStatement2, myStatement3, and so on, then provide the a value of <code>myStatement</code>. Data API does a case-sensitive match of SQL statement names to the prefix value you provide. ',
              }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            StatusStringSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The status of the SQL statement to list. Status values are defined as follows: </p> <ul> <li> <p>ABORTED - The query run was stopped by the user. </p> </li> <li> <p>ALL - A status value that includes all query statuses. This value can be used to filter results. </p> </li> <li> <p>FAILED - The query run failed. </p> </li> <li> <p>FINISHED - The query has finished running. </p> </li> <li> <p>PICKED - The query has been chosen to be run. </p> </li> <li> <p>STARTED - The query run has started. </p> </li> <li> <p>SUBMITTED - The query was submitted, but not yet processed. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListStatementsResponseSchema),
  postXAmzTargetRedshiftDataListTables: oc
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
    .output(ListTablesResponseSchema),
}
