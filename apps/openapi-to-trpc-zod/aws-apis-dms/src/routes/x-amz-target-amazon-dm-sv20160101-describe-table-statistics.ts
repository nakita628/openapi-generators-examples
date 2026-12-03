import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeTableStatisticsResponseSchema,
  FilterListSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeTableStatisticsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeTableStatistics: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
