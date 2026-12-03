import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeTableStatisticsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101DescribeTableStatistics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics',
    description:
      '<p>Returns table statistics on the database migration task, including table name, rows inserted, rows updated, and rows deleted.</p> <p>Note that the "last updated" column the DMS console only indicates the time that DMS last updated the table statistics record for a table. It does not indicate the time of the last update to the table.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxRecords?': type('string'),
      'Marker?': type('string'),
      ReplicationTaskArn: type(StringSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the replication task.'),
      ),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          '<p>Filters applied to table statistics.</p> <p>Valid filter names: schema-name | table-name | table-state</p> <p>A combination of filters creates an AND condition where each record matches all specified filters.</p>',
        ),
      ),
    }),
  )
  .output(DescribeTableStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
