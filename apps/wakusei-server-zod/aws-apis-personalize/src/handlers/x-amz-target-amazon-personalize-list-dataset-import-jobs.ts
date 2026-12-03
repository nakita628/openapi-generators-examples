import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListDatasetImportJobsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListDatasetImportJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListDatasetImportJobs',
    description:
      'Returns a list of dataset import jobs that use the given dataset. When a dataset is not specified, all the dataset import jobs associated with the account are listed. The response provides the properties for each dataset import job, including the Amazon Resource Name (ARN). For more information on dataset import jobs, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>. For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      datasetArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the dataset to list the dataset import jobs for.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDatasetImportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
