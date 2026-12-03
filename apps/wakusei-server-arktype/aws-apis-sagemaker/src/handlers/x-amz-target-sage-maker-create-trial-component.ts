import { os } from '@orpc/server'
import {
  CreateTrialComponentRequestSchema,
  CreateTrialComponentResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerCreateTrialComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateTrialComponent',
    description:
      '<p>Creates a <i>trial component</i>, which is a stage of a machine learning <i>trial</i>. A trial is composed of one or more trial components. A trial component can be used in multiple trials.</p> <p>Trial components include pre-processing jobs, training jobs, and batch transform jobs.</p> <p>When you use SageMaker Studio or the SageMaker Python SDK, all experiments, trials, and trial components are automatically tracked, logged, and indexed. When you use the Amazon Web Services SDK for Python (Boto), you must use the logging APIs provided by the SDK.</p> <p>You can add tags to a trial component and then use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API to search for the tags.</p>',
    successDescription: 'Success',
  })
  .input(CreateTrialComponentRequestSchema)
  .output(CreateTrialComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
