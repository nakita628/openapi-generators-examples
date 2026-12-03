import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTablesResponseSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetTimestream20181101ListTables = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Timestream_20181101.ListTables',
    description:
      'Provides a list of tables, along with the name, status, and retention properties of each table. See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.list-table.html">code sample</a> for details. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DatabaseName: v.optional(
        v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the Timestream database.')),
        ]),
      ),
    }),
  )
  .output(ListTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
