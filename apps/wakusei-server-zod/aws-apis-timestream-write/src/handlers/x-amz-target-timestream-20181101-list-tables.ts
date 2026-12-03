import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DatabaseName: z
        .intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The name of the Timestream database.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListTablesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
