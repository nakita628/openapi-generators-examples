import { os } from '@orpc/server'
import { CreateCodeRepositoryInputSchema, CreateCodeRepositoryOutputSchema } from '../components'

export const postXAmzTargetSageMakerCreateCodeRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateCodeRepository',
    description:
      '<p>Creates a Git repository as a resource in your SageMaker account. You can associate the repository with notebook instances so that you can use Git source control for the notebooks you create. The Git repository is a resource in your SageMaker account, so it can be associated with more than one notebook instance, and it persists independently from the lifecycle of any notebook instances it is associated with.</p> <p>The repository can be hosted either in <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/welcome.html">Amazon Web Services CodeCommit</a> or in any other Git repository.</p>',
    successDescription: 'Success',
  })
  .input(CreateCodeRepositoryInputSchema)
  .output(CreateCodeRepositoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
