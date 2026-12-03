import { os } from '@orpc/server'
import {
  CreateInferenceExperimentRequestSchema,
  CreateInferenceExperimentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateInferenceExperiment = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateInferenceExperiment',
    description:
      '<p> Creates an inference experiment using the configurations specified in the request. </p> <p> Use this API to setup and schedule an experiment to compare model variants on a Amazon SageMaker inference endpoint. For more information about inference experiments, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests.html">Shadow tests</a>. </p> <p> Amazon SageMaker begins your experiment at the scheduled time and routes traffic to your endpoint\'s model variants based on your specified configuration. </p> <p> While the experiment is in progress or after it has concluded, you can view metrics that compare your model variants. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/shadow-tests-view-monitor-edit.html">View, monitor, and edit shadow tests</a>. </p>',
    successDescription: 'Success',
  })
  .input(CreateInferenceExperimentRequestSchema)
  .output(CreateInferenceExperimentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
