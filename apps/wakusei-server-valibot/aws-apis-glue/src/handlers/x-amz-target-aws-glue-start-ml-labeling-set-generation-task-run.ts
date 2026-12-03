import { os } from '@orpc/server'
import {
  StartMLLabelingSetGenerationTaskRunRequestSchema,
  StartMLLabelingSetGenerationTaskRunResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueStartMLLabelingSetGenerationTaskRun = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StartMLLabelingSetGenerationTaskRun',
    description:
      '<p>Starts the active learning workflow for your machine learning transform to improve the transform\'s quality by generating label sets and adding labels.</p> <p>When the <code>StartMLLabelingSetGenerationTaskRun</code> finishes, Glue will have generated a "labeling set" or a set of questions for humans to answer.</p> <p>In the case of the <code>FindMatches</code> transform, these questions are of the form, “What is the correct way to group these rows together into groups composed entirely of matching records?” </p> <p>After the labeling process is finished, you can upload your labels with a call to <code>StartImportLabelsTaskRun</code>. After <code>StartImportLabelsTaskRun</code> finishes, all future runs of the machine learning transform will use the new and improved labels and perform a higher-quality transformation.</p>',
    successDescription: 'Success',
  })
  .input(StartMLLabelingSetGenerationTaskRunRequestSchema)
  .output(StartMLLabelingSetGenerationTaskRunResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
