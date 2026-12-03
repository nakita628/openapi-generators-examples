import { os } from '@orpc/server'
import * as z from 'zod'
import { DatasetNameSchema, ListDatasetsResponseSchema } from '../components'

export const postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDatasets',
    description:
      'Lists all datasets currently available in your account, filtering on the dataset name. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DatasetNameBeginsWith: z
        .intersection(
          DatasetNameSchema,
          z.any().meta({ description: 'The beginning of the name of the datasets to be listed. ' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
