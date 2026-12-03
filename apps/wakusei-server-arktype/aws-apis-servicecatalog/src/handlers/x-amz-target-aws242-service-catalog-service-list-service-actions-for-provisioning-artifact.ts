import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AcceptLanguageSchema,
  IdSchema,
  ListServiceActionsForProvisioningArtifactOutputSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceListServiceActionsForProvisioningArtifact = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact',
    description:
      'Returns a paginated list of self-service actions associated with the specified Product ID and Provisioning Artifact ID.',
    successDescription: 'Success',
  })
  .input(
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      ProductId: type(IdSchema).and(
        type('unknown').describe(
          'The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.',
        ),
      ),
      ProvisioningArtifactId: type(IdSchema).and(
        type('unknown').describe(
          'The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.',
        ),
      ),
      'AcceptLanguage?': type(AcceptLanguageSchema).and(
        type('unknown').describe(
          '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        ),
      ),
    }),
  )
  .output(ListServiceActionsForProvisioningArtifactOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
