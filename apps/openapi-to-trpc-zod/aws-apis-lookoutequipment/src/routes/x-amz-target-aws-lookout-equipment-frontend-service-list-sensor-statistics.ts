import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DatasetNameSchema,
  IngestionJobIdSchema,
  ListSensorStatisticsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatistics: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DatasetName: z.intersection(
          DatasetNameSchema,
          z
            .any()
            .meta({
              description:
                ' The name of the dataset associated with the list of Sensor Statistics. ',
            }),
        ),
        IngestionJobId: z
          .intersection(
            IngestionJobIdSchema,
            z
              .any()
              .meta({
                description:
                  ' The ingestion job id associated with the list of Sensor Statistics. To get sensor statistics for a particular ingestion job id, both dataset name and ingestion job id must be submitted as inputs. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListSensorStatisticsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
