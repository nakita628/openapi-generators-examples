import { os } from '@orpc/server'
import {
  DisableAWSOrganizationsAccessInputSchema,
  DisableAWSOrganizationsAccessOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceDisableAWSOrganizationsAccess = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess',
    description:
      '<p>Disable portfolio sharing through the Organizations service. This command will not delete your current shares, but prevents you from creating new shares throughout your organization. Current shares are not kept in sync with your organization structure if the structure changes after calling this API. Only the management account in the organization can call this API.</p> <p>You cannot call this API if there are active delegated administrators in the organization.</p> <p>Note that a delegated administrator is not authorized to invoke <code>DisableAWSOrganizationsAccess</code>.</p> <important> <p>If you share an Service Catalog portfolio in an organization within Organizations, and then disable Organizations access for Service Catalog, the portfolio access permissions will not sync with the latest changes to the organization structure. Specifically, accounts that you removed from the organization after disabling Service Catalog access will retain access to the previously shared portfolio.</p> </important>',
    successDescription: 'Success',
  })
  .input(DisableAWSOrganizationsAccessInputSchema)
  .output(DisableAWSOrganizationsAccessOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
