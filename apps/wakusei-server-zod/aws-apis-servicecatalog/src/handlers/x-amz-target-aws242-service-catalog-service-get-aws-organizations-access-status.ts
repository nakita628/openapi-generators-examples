import { os } from '@orpc/server'
import {
  GetAWSOrganizationsAccessStatusInputSchema,
  GetAWSOrganizationsAccessStatusOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceGetAWSOrganizationsAccessStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus',
    description:
      'Get the Access Status for Organizations portfolio share feature. This API can only be called by the management account in the organization or by a delegated admin.',
    successDescription: 'Success',
  })
  .input(GetAWSOrganizationsAccessStatusInputSchema)
  .output(GetAWSOrganizationsAccessStatusOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
