import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ComprehendFlywheelArnSchema,
  DatasetFilterSchema,
  ListDatasetsResponseSchema,
} from '../components'

export const postXAmzTargetComprehend20171127ListDatasets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.ListDatasets',
    description:
      'List the datasets that you have configured in this Region. For more information about datasets, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      FlywheelArn: z
        .intersection(
          ComprehendFlywheelArnSchema,
          z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
        )
        .exactOptional(),
      Filter: z
        .intersection(
          DatasetFilterSchema,
          z.any().meta({ description: 'Filters the datasets to be returned in the response.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
