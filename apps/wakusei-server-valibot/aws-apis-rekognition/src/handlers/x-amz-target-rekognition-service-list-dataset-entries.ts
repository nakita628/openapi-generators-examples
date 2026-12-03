import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DatasetArnSchema,
  DatasetLabelsSchema,
  HasErrorsSchema,
  IsLabeledSchema,
  ListDatasetEntriesResponseSchema,
  QueryStringSchema,
} from '../components'

export const postXAmzTargetRekognitionServiceListDatasetEntries = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=RekognitionService.ListDatasetEntries',
    description:
      '<p> Lists the entries (images) within a dataset. An entry is a JSON Line that contains the information for a single image, including the image location, assigned labels, and object location bounding boxes. For more information, see <a href="https://docs.aws.amazon.com/rekognition/latest/customlabels-dg/md-manifest-files.html">Creating a manifest file</a>.</p> <p>JSON Lines in the response include information about non-terminal errors found in the dataset. Non terminal errors are reported in <code>errors</code> lists within each JSON Line. The same information is reported in the training and testing validation result manifests that Amazon Rekognition Custom Labels creates during model training. </p> <p>You can filter the response in variety of ways, such as choosing which labels to return and returning JSON Lines created after a specific date. </p> <p>This operation requires permissions to perform the <code>rekognition:ListDatasetEntries</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DatasetArn: v.intersect([
        DatasetArnSchema,
        v.pipe(
          v.any(),
          v.description(' The Amazon Resource Name (ARN) for the dataset that you want to use. '),
        ),
      ]),
      ContainsLabels: v.optional(
        v.intersect([
          DatasetLabelsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies a label filter for the response. The response includes an entry only if one or more of the labels in <code>ContainsLabels</code> exist in the entry. ',
            ),
          ),
        ]),
      ),
      Labeled: v.optional(
        v.intersect([
          IsLabeledSchema,
          v.pipe(
            v.any(),
            v.description(
              " Specify <code>true</code> to get only the JSON Lines where the image is labeled. Specify <code>false</code> to get only the JSON Lines where the image isn't labeled. If you don't specify <code>Labeled</code>, <code>ListDatasetEntries</code> returns JSON Lines for labeled and unlabeled images. ",
            ),
          ),
        ]),
      ),
      SourceRefContains: v.optional(
        v.intersect([
          QueryStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If specified, <code>ListDatasetEntries</code> only returns JSON Lines where the value of <code>SourceRefContains</code> is part of the <code>source-ref</code> field. The <code>source-ref</code> field contains the Amazon S3 location of the image. You can use <code>SouceRefContains</code> for tasks such as getting the JSON Line for a single image, or gettting JSON Lines for all images within a specific folder.',
            ),
          ),
        ]),
      ),
      HasErrors: v.optional(
        v.intersect([
          HasErrorsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies an error filter for the response. Specify <code>True</code> to only include entries that have errors. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListDatasetEntriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
