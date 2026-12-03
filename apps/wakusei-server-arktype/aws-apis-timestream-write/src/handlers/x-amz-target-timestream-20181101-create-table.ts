import { os } from '@orpc/server'
import { CreateTableRequestSchema, CreateTableResponseSchema } from '../components'

export const postXAmzTargetTimestream20181101CreateTable = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.CreateTable',
    description:
      'Adds a new table to an existing database in your account. In an Amazon Web Services account, table names must be at least unique within each Region if they are in the same database. You might have identical table names in the same Region if the tables are in separate databases. While creating the table, you must specify the table name, database name, and the retention properties. <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/ts-limits.html">Service quotas apply</a>. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.create-table.html">code sample</a> for details. ',
    successDescription: 'Success',
  })
  .input(CreateTableRequestSchema)
  .output(CreateTableResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
