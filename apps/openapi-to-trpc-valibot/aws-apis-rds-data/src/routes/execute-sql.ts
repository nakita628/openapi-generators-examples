import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExecuteSqlResponseSchema } from '../components'

const t = initTRPC.create()

export const ExecuteSqlRouter = t.router({
  postExecuteSql: t.procedure
    .input(
      v.object({
        dbClusterOrInstanceArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
          v.description('The ARN of the Aurora Serverless DB cluster.'),
        ),
        awsSecretStoreArn: v.pipe(
          v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
          v.description(
            '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
          ),
        ),
        sqlStatements: v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(65536)),
          v.description(
            '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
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
            v.description('The name of the database schema.'),
          ),
        ),
      }),
    )
    .output(ExecuteSqlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
