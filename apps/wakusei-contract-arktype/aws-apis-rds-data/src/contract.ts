import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  BatchExecuteStatementResponseSchema,
  BeginTransactionResponseSchema,
  CommitTransactionResponseSchema,
  DecimalReturnTypeSchema,
  ExecuteSqlResponseSchema,
  ExecuteStatementResponseSchema,
  LongReturnTypeSchema,
  RollbackTransactionResponseSchema,
  SqlParameterSchema,
  SqlParametersListSchema,
} from './components'

export const contract = {
  postBatchExecute: oc
    .route({
      method: 'POST',
      path: '/BatchExecute',
      description:
        "<p>Runs a batch SQL statement over an array of data.</p> <p>You can run bulk update and insert operations for multiple records using a DML statement with different parameter sets. Bulk operations can provide a significant performance improvement over individual insert and update operations.</p> <note> <p>If a call isn't part of a transaction because it doesn't include the <code>transactionID</code> parameter, changes that result from the call are committed automatically.</p> <p>There isn't a fixed upper limit on the number of parameter sets. However, the maximum size of the HTTP request submitted through the Data API is 4 MiB. If the request exceeds this limit, the Data API returns an error and doesn't process the request. This 4-MiB limit includes the size of the HTTP headers and the JSON notation in the request. Thus, the number of parameter sets that you can include depends on a combination of factors, such as the size of the SQL statement and the size of each parameter set.</p> <p>The response size limit is 1 MiB. If the call returns more than 1 MiB of response data, the call is terminated.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
        secretArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
          ),
        sql: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe(
            "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
          ),
        'database?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database.'),
        'schema?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
          ),
        'parameterSets?': type(SqlParametersListSchema)
          .array()
          .describe(
            '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
          ),
        'transactionId?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
          ),
      }),
    )
    .output(BatchExecuteStatementResponseSchema),
  postBeginTransaction: oc
    .route({
      method: 'POST',
      path: '/BeginTransaction',
      description:
        "<p>Starts a SQL transaction.</p> <note> <p>A transaction can run for a maximum of 24 hours. A transaction is terminated and rolled back automatically after 24 hours.</p> <p>A transaction times out if no calls use its transaction ID in three minutes. If a transaction times out before it's committed, it's rolled back automatically.</p> <p>DDL statements inside a transaction cause an implicit commit. We recommend that you run each DDL statement in a separate <code>ExecuteStatement</code> call with <code>continueAfterTimeout</code> enabled.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
        secretArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name or ARN of the secret that enables access to the DB cluster.'),
        'database?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database.'),
        'schema?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database schema.'),
      }),
    )
    .output(BeginTransactionResponseSchema),
  postCommitTransaction: oc
    .route({
      method: 'POST',
      path: '/CommitTransaction',
      description:
        'Ends a SQL transaction started with the <code>BeginTransaction</code> operation and commits the changes.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
        secretArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name or ARN of the secret that enables access to the DB cluster.'),
        transactionId: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe('The identifier of the transaction to end and commit.'),
      }),
    )
    .output(CommitTransactionResponseSchema),
  postExecuteSql: oc
    .route({
      method: 'POST',
      path: '/ExecuteSql',
      description:
        '<p>Runs one or more SQL statements.</p> <note> <p>This operation is deprecated. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation.</p> </note>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      type({
        dbClusterOrInstanceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The ARN of the Aurora Serverless DB cluster.'),
        awsSecretStoreArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
          ),
        sqlStatements: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe(
            '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
          ),
        'database?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database.'),
        'schema?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database schema.'),
      }),
    )
    .output(ExecuteSqlResponseSchema),
  postExecute: oc
    .route({
      method: 'POST',
      path: '/Execute',
      description:
        "<p>Runs a SQL statement against a database.</p> <note> <p>If a call isn't part of a transaction because it doesn't include the <code>transactionID</code> parameter, changes that result from the call are committed automatically.</p> <p>If the binary response data from the database is more than 1 MB, the call is terminated.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
        secretArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
          ),
        sql: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          )
          .describe('The SQL statement to run.'),
        'database?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the database.'),
        'schema?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
          ),
        'parameters?': type(SqlParameterSchema)
          .array()
          .describe(
            '<p>The parameters for the SQL statement.</p> <note> <p>Array parameters are not supported.</p> </note>',
          ),
        'transactionId?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe(
            "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
          ),
        'includeResultMetadata?': type('boolean').describe(
          'A value that indicates whether to include metadata in the results.',
        ),
        'continueAfterTimeout?': type('boolean').describe(
          '<p>A value that indicates whether to continue running the statement after the call times out. By default, the statement stops running when the call times out.</p> <note> <p>For DDL statements, we recommend continuing to run the statement after the call times out. When a DDL statement terminates before it is finished running, it can result in errors and possibly corrupted data structures.</p> </note>',
        ),
        'resultSetOptions?': type({
          'decimalReturnType?': type(DecimalReturnTypeSchema).and(
            type('unknown').describe(
              '<p>A value that indicates how a field of <code>DECIMAL</code> type is represented in the response. The value of <code>STRING</code>, the default, specifies that it is converted to a String value. The value of <code>DOUBLE_OR_LONG</code> specifies that it is converted to a Long value if its scale is 0, or to a Double value otherwise.</p> <note> <p>Conversion to Double or Long can result in roundoff errors due to precision loss. We recommend converting to String, especially when working with currency values.</p> </note>',
            ),
          ),
          'longReturnType?': type(LongReturnTypeSchema).and(
            type('unknown').describe(
              'A value that indicates how a field of <code>LONG</code> type is represented. Allowed values are <code>LONG</code> and <code>STRING</code>. The default is <code>LONG</code>. Specify <code>STRING</code> if the length or precision of numeric values might cause truncation or rounding errors. ',
            ),
          ),
        }).describe('Options that control how the result set is returned.'),
        'formatRecordsAs?': type("'NONE' | 'JSON'").describe(
          '<p>A value that indicates whether to format the result set as a single JSON string. This parameter only applies to <code>SELECT</code> statements and is ignored for other types of statements. Allowed values are <code>NONE</code> and <code>JSON</code>. The default value is <code>NONE</code>. The result is returned in the <code>formattedRecords</code> field.</p> <p>For usage information about the JSON format for result sets, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/data-api.html">Using the Data API</a> in the <i>Amazon Aurora User Guide</i>.</p>',
        ),
      }),
    )
    .output(ExecuteStatementResponseSchema),
  postRollbackTransaction: oc
    .route({
      method: 'POST',
      path: '/RollbackTransaction',
      description:
        'Performs a rollback of a transaction. Rolling back a transaction cancels its changes.',
      successDescription: 'Success',
    })
    .input(
      type({
        resourceArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
        secretArn: type('string')
          .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('The name or ARN of the secret that enables access to the DB cluster.'),
        transactionId: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 192 || ctx.mustBe('at most 192 characters'))
          .describe('The identifier of the transaction to roll back.'),
      }),
    )
    .output(RollbackTransactionResponseSchema),
}
