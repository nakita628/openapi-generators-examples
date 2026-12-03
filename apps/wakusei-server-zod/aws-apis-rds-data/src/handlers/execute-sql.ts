import { os } from '@orpc/server'
import * as z from 'zod'
import { ExecuteSqlResponseSchema } from '../components'

export const postExecuteSql = os
  .route({
    method: 'POST',
    path: '/ExecuteSql',
    description:
      '<p>Runs one or more SQL statements.</p> <note> <p>This operation is deprecated. Use the <code>BatchExecuteStatement</code> or <code>ExecuteStatement</code> operation.</p> </note>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      dbClusterOrInstanceArn: z
        .string()
        .min(11)
        .max(100)
        .meta({ description: 'The ARN of the Aurora Serverless DB cluster.' }),
      awsSecretStoreArn: z
        .string()
        .min(11)
        .max(100)
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of the secret that enables access to the DB cluster. Enter the database user name and password for the credentials in the secret.</p> <p>For information about creating the secret, see <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/create_database_secret.html">Create a database secret</a>.</p>',
        }),
      sqlStatements: z
        .string()
        .min(0)
        .max(65536)
        .meta({
          description:
            '<p>One or more SQL statements to run on the DB cluster.</p> <p>You can separate SQL statements from each other with a semicolon (;). Any valid SQL statement is permitted, including data definition, data manipulation, and commit statements. </p>',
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
        .meta({ description: 'The name of the database schema.' })
        .exactOptional(),
    }),
  )
  .output(ExecuteSqlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
