import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DatasetNameBeginsWith: v.optional(
        v.intersect([
          DatasetNameSchema,
          v.pipe(
            v.any(),
            v.description('The beginning of the name of the datasets to be listed. '),
          ),
        ]),
      ),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
