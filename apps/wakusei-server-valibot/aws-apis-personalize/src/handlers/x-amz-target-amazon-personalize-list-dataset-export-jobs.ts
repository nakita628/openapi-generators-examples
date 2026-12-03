import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListDatasetExportJobsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListDatasetExportJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListDatasetExportJobs',
    description:
      'Returns a list of dataset export jobs that use the given dataset. When a dataset is not specified, all the dataset export jobs associated with the account are listed. The response provides the properties for each dataset export job, including the Amazon Resource Name (ARN). For more information on dataset export jobs, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetExportJob.html">CreateDatasetExportJob</a>. For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      datasetArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the dataset to list the dataset export jobs for.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListDatasetExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
