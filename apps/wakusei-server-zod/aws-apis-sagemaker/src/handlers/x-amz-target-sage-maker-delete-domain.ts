import { os } from '@orpc/server'
import { DeleteDomainRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteDomain',
    description:
      'Used to delete a domain. If you onboarded with IAM mode, you will need to delete your domain to onboard again using IAM Identity Center. Use with caution. All of the members of the domain will lose access to their EFS volume, including data, notebooks, and other artifacts. ',
    successDescription: 'Success',
  })
  .input(DeleteDomainRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
