import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchExecuteStatementResponseSchema, SqlParametersListSchema } from '../components'

export const postBatchExecute = os
  .route({
    method: 'POST',
    path: '/BatchExecute',
    description:
      "<p>Runs a batch SQL statement over an array of data.</p> <p>You can run bulk update and insert operations for multiple records using a DML statement with different parameter sets. Bulk operations can provide a significant performance improvement over individual insert and update operations.</p> <note> <p>If a call isn't part of a transaction because it doesn't include the <code>transactionID</code> parameter, changes that result from the call are committed automatically.</p> <p>There isn't a fixed upper limit on the number of parameter sets. However, the maximum size of the HTTP request submitted through the Data API is 4 MiB. If the request exceeds this limit, the Data API returns an error and doesn't process the request. This 4-MiB limit includes the size of the HTTP headers and the JSON notation in the request. Thus, the number of parameter sets that you can include depends on a combination of factors, such as the size of the SQL statement and the size of each parameter set.</p> <p>The response size limit is 1 MiB. If the call returns more than 1 MiB of response data, the call is terminated.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceArn: z
        .string()
        .min(11)
        .max(100)
        .meta({
          description: 'The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.',
        }),
      secretArn: z
        .string()
        .min(11)
        .max(100)
        .meta({
          description:
            '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        }),
      sql: z
        .string()
        .min(0)
        .max(65536)
        .meta({
          description:
            "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
        }),
      database: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'The name of the database.' })
        .exactOptional(),
      schema: z
        .string()
        .min(0)
        .max(64)
        .meta({
          description:
            "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
        })
        .exactOptional(),
      parameterSets: z
        .array(SqlParametersListSchema)
        .meta({
          description:
            '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
        })
        .exactOptional(),
      transactionId: z
        .string()
        .min(0)
        .max(192)
        .meta({
          description:
            "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
        })
        .exactOptional(),
    }),
  )
  .output(BatchExecuteStatementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
