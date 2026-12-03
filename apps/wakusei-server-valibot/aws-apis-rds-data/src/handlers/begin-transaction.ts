import { os } from '@orpc/server'
import * as v from 'valibot'
import { BeginTransactionResponseSchema } from '../components'

export const postBeginTransaction = os
  .route({
    method: 'POST',
    path: '/BeginTransaction',
    description:
      "<p>Starts a SQL transaction.</p> <note> <p>A transaction can run for a maximum of 24 hours. A transaction is terminated and rolled back automatically after 24 hours.</p> <p>A transaction times out if no calls use its transaction ID in three minutes. If a transaction times out before it's committed, it's rolled back automatically.</p> <p>DDL statements inside a transaction cause an implicit commit. We recommend that you run each DDL statement in a separate <code>ExecuteStatement</code> call with <code>continueAfterTimeout</code> enabled.</p> </note>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      resourceArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description('The Amazon Resource Name (ARN) of the Aurora Serverless DB cluster.'),
      ),
      secretArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(11), v.maxCodePoints(100)),
        v.description('The name or ARN of the secret that enables access to the DB cluster.'),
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
  .output(BeginTransactionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
