import { os } from '@orpc/server'
import { CreateTrialRequestSchema, CreateTrialResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateTrial = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateTrial',
    description:
      '<p>Creates an SageMaker <i>trial</i>. A trial is a set of steps called <i>trial components</i> that produce a machine learning model. A trial is part of a single SageMaker <i>experiment</i>.</p> <p>When you use SageMaker Studio or the SageMaker Python SDK, all experiments, trials, and trial components are automatically tracked, logged, and indexed. When you use the Amazon Web Services SDK for Python (Boto), you must use the logging APIs provided by the SDK.</p> <p>You can add tags to a trial and then use the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_Search.html">Search</a> API to search for the tags.</p> <p>To get a list of all your trials, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ListTrials.html">ListTrials</a> API. To view a trial\'s properties, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeTrial.html">DescribeTrial</a> API. To create a trial component, call the <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateTrialComponent.html">CreateTrialComponent</a> API.</p>',
    successDescription: 'Success',
  })
  .input(CreateTrialRequestSchema)
  .output(CreateTrialResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
