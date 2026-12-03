import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DatasetNameSchema,
  IngestionJobIdSchema,
  ListSensorStatisticsResponseSchema,
} from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatistics = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics',
    description:
      ' Lists statistics about the data collected for each of the sensors that have been successfully ingested in the particular dataset. Can also be used to retreive Sensor Statistics for a previous ingestion job. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DatasetName: z.intersection(
        DatasetNameSchema,
        z
          .any()
          .meta({
            description: ' The name of the dataset associated with the list of Sensor Statistics. ',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
