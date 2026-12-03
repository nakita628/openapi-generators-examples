import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      FlywheelArn: v.optional(
        v.intersect([
          ComprehendFlywheelArnSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel.')),
        ]),
      ),
      Filter: v.optional(
        v.intersect([
          DatasetFilterSchema,
          v.pipe(v.any(), v.description('Filters the datasets to be returned in the response.')),
        ]),
      ),
    }),
  )
  .output(ListDatasetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
