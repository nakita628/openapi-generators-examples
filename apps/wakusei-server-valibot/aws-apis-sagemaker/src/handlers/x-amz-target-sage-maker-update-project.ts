import { os } from '@orpc/server'
import { UpdateProjectInputSchema, UpdateProjectOutputSchema } from '../components'

export const postXAmzTargetSageMakerUpdateProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateProject',
    description:
      '<p>Updates a machine learning (ML) project that is created from a template that sets up an ML pipeline from training to deploying an approved model.</p> <note> <p>You must not update a project that is in use. If you update the <code>ServiceCatalogProvisioningUpdateDetails</code> of a project that is active or being created, or updated, you may lose resources already created by the project.</p> </note>',
    successDescription: 'Success',
  })
  .input(UpdateProjectInputSchema)
  .output(UpdateProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
