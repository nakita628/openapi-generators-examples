import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DatasetNameSchema,
  IngestionJobIdSchema,
  ListSensorStatisticsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatistics: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        DatasetName: v.intersect([
          DatasetNameSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The name of the dataset associated with the list of Sensor Statistics. ',
            ),
          ),
        ]),
        IngestionJobId: v.optional(
          v.intersect([
            IngestionJobIdSchema,
            v.pipe(
              v.any(),
              v.description(
                ' The ingestion job id associated with the list of Sensor Statistics. To get sensor statistics for a particular ingestion job id, both dataset name and ingestion job id must be submitted as inputs. ',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListSensorStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
