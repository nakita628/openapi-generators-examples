import { os } from '@orpc/server'
import { CreateProjectInputSchema, CreateProjectOutputSchema } from '../components'

export const postXAmzTargetSageMakerCreateProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateProject',
    description:
      'Creates a machine learning (ML) project that can contain one or more templates that set up an ML pipeline from training to deploying an approved model.',
    successDescription: 'Success',
  })
  .input(CreateProjectInputSchema)
  .output(CreateProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
