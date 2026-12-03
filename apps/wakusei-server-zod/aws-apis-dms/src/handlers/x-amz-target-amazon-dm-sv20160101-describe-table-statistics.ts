import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      ReplicationTaskArn: z.intersection(
        StringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
      ),
      Filters: z
        .intersection(
          FilterListSchema,
          z
            .any()
            .meta({
              description:
                '<p>Filters applied to table statistics.</p> <p>Valid filter names: schema-name | table-name | table-state</p> <p>A combination of filters creates an AND condition where each record matches all specified filters.</p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeTableStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
