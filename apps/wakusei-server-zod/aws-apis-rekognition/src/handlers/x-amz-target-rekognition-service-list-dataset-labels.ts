import { os } from '@orpc/server'
import * as z from 'zod'
import { DatasetArnSchema, ListDatasetLabelsResponseSchema } from '../components'

export const postXAmzTargetRekognitionServiceListDatasetLabels = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.ListDatasetLabels',
    description:
      '<p>Lists the labels in a dataset. Amazon Rekognition Custom Labels uses labels to describe images. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/md-labeling-images.html">Labeling images</a>. </p> <p> Lists the labels in a dataset. Amazon Rekognition Custom Labels uses labels to describe images. For more information, see Labeling images in the <i>Amazon Rekognition Custom Labels Developer Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DatasetArn: z.intersection(
        DatasetArnSchema,
        z
          .any()
          .meta({
            description: ' The Amazon Resource Name (ARN) of the dataset that you want to use. ',
          }),
      ),
    }),
  )
  .output(ListDatasetLabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
