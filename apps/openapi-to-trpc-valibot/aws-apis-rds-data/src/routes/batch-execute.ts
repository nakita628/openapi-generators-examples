import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchExecuteStatementResponseSchema, SqlParametersListSchema } from '../components'

const t = initTRPC.create()

export const BatchExecuteRouter = t.router({
  postBatchExecute: t.procedure
    .input(
      v.object({
        resourceArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
          v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
        ),
        secretArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
          v.description(
            '<p>The ARN of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
          ),
        ),
        sql: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
          v.description(
            "The SQL statement to run. Don't include a semicolon (;) at the end of the SQL statement.",
          ),
        ),
        database: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description('The name of the database.'),
          ),
        ),
        schema: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64)),
            v.description(
              "<p>The name of the database schema.</p> <note> <p>Currently, the <code>schema</code> parameter isn't supported.</p> </note>",
            ),
          ),
        ),
        parameterSets: v.optional(
          v.pipe(
            v.array(SqlParametersListSchema),
            v.description(
              '<p>The parameter set for the batch operation.</p> <p>The SQL statement is executed as many times as the number of parameter sets provided. To execute a SQL statement with no parameters, use one of the following options:</p> <ul> <li> <p>Specify one or more empty parameter sets.</p> </li> <li> <p>Use the <code>ExecuteStatement</code> operation instead of the <code>BatchExecuteStatement</code> operation.</p> </li> </ul> <note> <p>Array parameters are not supported.</p> </note>',
            ),
          ),
        ),
        transactionId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(192)),
            v.description(
              "<p>The identifier of a transaction that was started by using the <code>BeginTransaction</code> operation. Specify the transaction ID of the transaction that you want to include the SQL statement in.</p> <p>If the SQL statement is not part of a transaction, don't set this parameter.</p>",
            ),
          ),
        ),
      }),
    )
    .output(BatchExecuteStatementResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
